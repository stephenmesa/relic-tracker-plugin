import { ensureStyle } from "./style.js";
import { installDraggableWindow, installResizableWindow } from "./window.js";
import { readBooleanPreference, writeBooleanPreference } from "./storage.js";
import { buildRowsHtml } from "./operations/buildRows.js";
import { downloadRelicData } from "./operations/downloadRelicData.js";

const OVERLAY_ID = "ef-relic-tracker-overlay";
const COLLAPSED_STORAGE_KEY = "__EF_RELIC_TRACKER_COLLAPSED__";
const SIZE_STORAGE_KEY = "__EF_RELIC_TRACKER_SIZE__";

let relicData = null;

let localeData = null;

async function loadLocale() {
  if (localeData) return localeData;
  const url = `${window.gameBaseUrl}/assets/locales/en.json`;
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Failed to load locale: ${response.status}`);
  }
  localeData = await response.json();
  return localeData;
}

export async function createRelicTrackerOverlay() {
    ensureStyle(OVERLAY_ID);
    await loadLocale(); // Load locale data before creating the overlay

    const node = document.createElement("div");
    node.id = OVERLAY_ID;
    node.dataset.efPluginOverlay = "relic-tracker";
    node.innerHTML = `
<div class="ef-relic-tracker-header">
  <div class="ef-relic-tracker-title">Relic Tracker</div>
  <button class="ef-relic-tracker-collapse" data-action="toggleCollapse" type="button" aria-label="Minimize Relic Tracker">-</button>
</div>
<div class="ef-relic-tracker-status">Scanning</div>
<div class="ef-relic-tracker-list"></div>
<div class="ef-relic-tracker-resize" aria-hidden="true"></div>
`;

    const status = node.querySelector(".ef-relic-tracker-status");
    const header = node.querySelector(".ef-relic-tracker-header");
    const collapseButton = node.querySelector('[data-action="toggleCollapse"]');
    const resizeHandle = node.querySelector(".ef-relic-tracker-resize");
    const list = node.querySelector(".ef-relic-tracker-list");
    let collapsed = false;
    let listInteractionHoldUntil = 0;
    let lastListHtml = "";

    document.body.appendChild(node);
    installDraggableWindow(node, header, "__EF_RELIC_TRACKER_POSITION__");

    function setCollapsed(nextCollapsed) {
        collapsed = !!nextCollapsed;
        node.classList.toggle("ef-relic-tracker-collapsed", collapsed);
        if (collapsed) {
            node.style.width = "";
            node.style.height = "";
            node.style.minWidth = "";
            node.style.minHeight = "";
        } else {
            node.__efApplyStoredSize?.();
        }
        if (collapseButton) {
            collapseButton.textContent = collapsed ? "+" : "-";
            collapseButton.setAttribute("aria-pressed", collapsed ? "true" : "false");
            collapseButton.setAttribute("aria-label", collapsed ? "Expand Relic Tracker" : "Minimize Relic Tracker");
        }
        writeBooleanPreference(COLLAPSED_STORAGE_KEY, collapsed);
    }

    function stopOverlayEvent(event) {
        event.stopPropagation();
    }

    function holdListRender() {
        listInteractionHoldUntil = performance.now() + 250;
    }

    for (const element of [collapseButton]) {
        element?.addEventListener("click", stopOverlayEvent);
        element?.addEventListener("pointerdown", stopOverlayEvent);
        element?.addEventListener("input", stopOverlayEvent);
    }
    list?.addEventListener("pointerdown", holdListRender);
    list?.addEventListener("input", holdListRender);
    list?.addEventListener("change", holdListRender);

    collapseButton?.addEventListener("click", (event) => {
        event.preventDefault();
        setCollapsed(!collapsed);
    });
    if (list) {
        lastListHtml = buildRowsHtml();
        list.innerHTML = lastListHtml;

        list.addEventListener("click", (event) => {
            const target = event.target;
            if (!(target instanceof HTMLElement)) {
                return;
            }
            const downloadRelicDataButton = target.closest("[data-download-data='true']");
            if (downloadRelicDataButton) {
                event.preventDefault();
                downloadRelicData(relicData);
            }
        });
    }
    setCollapsed(readBooleanPreference(COLLAPSED_STORAGE_KEY, false));
    installResizableWindow(node, resizeHandle, SIZE_STORAGE_KEY, { minWidth: 230, minHeight: 220 });

    return {
        setScanning(message = "Scanning...") {
            if (status) {
                status.textContent = message;
            }
        },
        setState(state) {
            if (list && (performance.now() >= listInteractionHoldUntil || list.children.length === 0)) {
                relicData = state;

                const nextListHtml = buildRowsHtml(relicData, localeData);
                if (nextListHtml !== lastListHtml) {
                    lastListHtml = nextListHtml;
                    list.innerHTML = nextListHtml;
                }
            }
        },
        setError(message) {
            if (status) {
                status.textContent = message;
                status.classList.toggle("ef-relic-tracker-hidden", false);
            }
        },
        remove() {
            node.remove();
        }
    };
}
