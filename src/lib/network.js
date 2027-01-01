import { useSyncExternalStore } from "react";

// True on 3G or slower, or with the browser's data saver on. Only Chrome-based browsers report this;
// everywhere else it's false, and pictures are still picked to fit the screen.
// index.html has the same check for the pictures that start loading before the app does.
const connection = typeof navigator === "undefined" ? undefined : navigator.connection;
const slow = Boolean(connection && (connection.saveData || /2g|3g/.test(connection.effectiveType)));

const never = () => () => {}; // decided once per visit: pictures don't reload if the signal changes

export const useSlowConnection = () => useSyncExternalStore(never, () => slow, () => false);
