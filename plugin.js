import { attachRelicTracker } from "./index.js";

export default {
    id: "relic-tracker",
    handleKey: "__EF_RELIC_TRACKER_HANDLE__",

    setup(runtime) {
        return attachRelicTracker(runtime);
    }
};
