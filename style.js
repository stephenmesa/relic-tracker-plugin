export function ensureStyle(overlayId) {
    if (document.getElementById(`${overlayId}-style`)) {
        return;
    }

    const style = document.createElement("style");
    style.id = `${overlayId}-style`;
    style.textContent = `
#${overlayId} {
  position: fixed;
  top: 42px;
  left: 8px;
  z-index: 2147483647;
  box-sizing: border-box;
  width: 230px;
  min-width: 230px;
  max-width: calc(100vw - 16px);
  min-height: 322px;
  padding: 9px 11px;
  overflow: scroll;
  border: 1px solid rgba(255, 224, 138, 0.35);
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.72);
  color: #ffe08a;
  font-family: monospace;
  font-size: 12px;
  line-height: 1.25;
  pointer-events: auto;
  display: flex;
  flex-direction: column;
}
#${overlayId} .ef-relic-tracker-header,
#${overlayId} .ef-relic-tracker-status,
#${overlayId} .ef-relic-tracker-list-title,
#${overlayId} .ef-relic-tracker-resize {
  flex-shrink: 0;
}
#${overlayId} .ef-relic-tracker-list-container {
  flex-grow: 1;
  overflow-y: auto;
  max-height: 300px;
}
#${overlayId} .ef-relic-tracker-footer {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding-top: 10px;
}
#${overlayId} div {
  user-select: text;
}
#${overlayId} .ef-relic-tracker-resize {
  position: absolute;
  right: 2px;
  bottom: 2px;
  width: 14px;
  height: 14px;
  cursor: nwse-resize;
  pointer-events: auto;
}
#${overlayId} .ef-relic-tracker-resize::after {
  content: "";
  position: absolute;
  right: 2px;
  bottom: 2px;
  width: 8px;
  height: 8px;
  border-right: 1px solid rgba(255, 224, 138, 0.70);
  border-bottom: 1px solid rgba(255, 224, 138, 0.70);
}
#${overlayId}.ef-relic-tracker-collapsed {
  min-width: 150px;
  width: 150px;
  min-height: 0;
  height: 38px;
  overflow: hidden;
  padding: 9px 11px;
}
#${overlayId}.ef-relic-tracker-collapsed > :not(.ef-relic-tracker-header) {
  display: none !important;
}
#${overlayId}.ef-relic-tracker-collapsed .ef-relic-tracker-resize {
  display: none !important;
}
#${overlayId}.ef-relic-tracker-collapsed .ef-relic-tracker-header {
  min-height: 18px;
}
#${overlayId}.ef-relic-tracker-collapsed .ef-relic-tracker-collapse {
  top: -2px;
  left: -4px;
}
#${overlayId} .ef-relic-tracker-list-title {
  font-size: 11px;
  font-weight: 700;
  margin-bottom: 4px;
}
#${overlayId} .ef-relic-tracker-summary-row {
  display: flex;
  justify-content: space-between;
  gap: 6px;
}
#${overlayId} .ef-relic-tracker-header {
  position: relative;
  min-height: 20px;
}
#${overlayId} .ef-relic-tracker-title {
  font-size: 14px;
  font-weight: 700;
  margin: 0 0 0 24px;
  text-align: center;
}
#${overlayId} .ef-relic-tracker-collapse {
  position: absolute;
  top: -2px;
  left: -4px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  box-sizing: border-box;
  border: 1px solid rgba(255, 224, 138, 0.45);
  border-radius: 3px;
  background: rgba(255, 224, 138, 0.12);
  color: #ffe08a;
  font: inherit;
  font-weight: 700;
  line-height: 1;
  padding: 0;
  cursor: pointer;
  text-align: center;
}
#${overlayId} .ef-relic-tracker-collapse:hover {
  background: rgba(255, 224, 138, 0.22);
}
#${overlayId} .ef-relic-tracker-status {
  margin-top: 8px;
  text-align: center;
}
#${overlayId} .ef-relic-tracker-hidden {
  display: none !important;
}
#${overlayId} .ef-relic-tracker-list {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  overflow: hidden;
  grid-template-columns: 1fr;
  align-content: start;
  gap: 6px;
  margin-top: 8px;
}
#${overlayId} .ef-guild-war-pigs-button {
  height: 28px;
  border: 1px solid rgba(255, 224, 138, 0.45);
  border-radius: 6px;
  background: rgba(0, 0, 0, 0.32);
  color: #ffe08a;
  font: inherit;
  cursor: pointer;
}
`;
    document.head.appendChild(style);
}