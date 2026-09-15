import { getState, setState } from "@/store/appStore";
import { loadCloudPartyState } from "./cloud.functions";

let syncing: Promise<void> | null = null;

export function syncCloudPartyState() {
  if (syncing) return syncing;
  syncing = loadCloudPartyState()
    .then(({ scores, photos }) => {
      setState((state) => ({
        ...state,
        scoreEvents: [...state.scoreEvents.filter((item) => !scores.some((cloud) => cloud.id === item.id)), ...scores],
        photos: [...state.photos.filter((item) => !photos.some((cloud) => cloud.id === item.id)), ...photos],
      }));
    })
    .finally(() => {
      syncing = null;
    });
  return syncing;
}

export function currentCloudSnapshot() {
  const state = getState();
  return { scores: state.scoreEvents, photos: state.photos };
}