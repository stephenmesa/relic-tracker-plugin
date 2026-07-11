import { downloadTxtFile } from "../utils.js";

export function downloadRelicData(relicData) {
    if (!relicData || typeof relicData !== "object") {
        return;
    }

    // Assuming warInfoObject is your parsed JSON
    const ownedRelics = relicData?.relicInfo?.owned;

    const formattedRelics = {};

    const assumedMinLevel = 20;

    // Assume there are 120 relics total. This is terrible, but works for now...
    for (let index = 1; index <= 120; index++) {
        const relic = ownedRelics.find(r => r.kindNum === index);

        if (relic) {
            formattedRelics[index] = {
                is_owned: true,
                level: assumedMinLevel + relic.limitBreak,
                transcendence: relic.trans,
            };
        } else {
            formattedRelics[index] = {
                is_owned: false,
                level: assumedMinLevel,
                transcendence: 0,
            };
        }
        
    }

    const filename = "user_state.json";
    downloadTxtFile(JSON.stringify(formattedRelics, null, 2), filename);
}
