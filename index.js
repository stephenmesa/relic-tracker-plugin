import { createRelicTrackerOverlay } from "./overlay.js";

function createLiveState() {
    return {
        relicInfo: null,
    };
}

export async function attachRelicTracker(runtime) {
    const overlay = await createRelicTrackerOverlay();
    let attached = true;

    const liveState = createLiveState();
    let lastRenderedStateSignature = "";

    window.__EF_RELIC_TRACKER_STATE__ = {
        status: "scanning",
    };
    window.__EF_RELIC_TRACKER_LIVE_STATE__ = liveState;

    const unsubscribeJsonParse = runtime.hooks.onJsonParse((parsed) => {
        if (parsed && parsed.body && parsed.body.treasure && parsed.body.treasure.owned) {
            liveState.relicInfo = parsed.body.treasure;

            window.__EF_RELIC_TRACKER_STATE__.status = "live";
            overlay.setScanning("");
            render();
        }
    });

    function render() {
        if (!attached) {
            return;
        }

        const stateSignature = JSON.stringify(liveState);
        if (stateSignature === lastRenderedStateSignature) {
            return;
        }
        lastRenderedStateSignature = stateSignature;
        window.requestAnimationFrame(() => {
            if (attached && stateSignature === lastRenderedStateSignature) {
                overlay.setState(liveState);
            }
        });
    }

    overlay.setScanning();

    return {
        detach() {
            if (!attached) {
                return;
            }
            attached = false;
            unsubscribeJsonParse();
            runtime.logger.info("relic-tracker", "detached");
            overlay.remove();
            window.__EF_RELIC_TRACKER_STATE__.status = "detached";
        }
    };
}
