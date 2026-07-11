const getOwnedRelics = (relicData) => {
    return relicData?.relicInfo?.owned;
};

export function buildRowsHtml(relicData, localeData) {
    if (!relicData || typeof relicData !== "object" || !localeData || typeof localeData !== "object") {
        return "";
    }

    const myRelics = getOwnedRelics(relicData);

    return `<div class="ef-relic-tracker-list-title">Owned Relics</div>
    <div class="ef-relic-tracker-list-container">
        ${myRelics.map(relic => {
            const {
                kindNum: relicId,
                enhance,
                trans,
                limitBreak,
            } = relic;
            const relicName = localeData[`TREASURE_NAME_${relicId}`];
            return `<div class="ef-relic-tracker-summary-row">${relicName}</div>`;
        }).join(`\n`)}
    </div>
    <div class="ef-relic-tracker-footer">
        <button class="ef-relic-tracker-download-data-button ef-relic-tracker-button" data-download-data="true" type="button">Download Relic Data</button>
    </div>`;
}
