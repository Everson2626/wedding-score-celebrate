import { getState, setState } from "@/store/appStore";
import { loadCloudPartyState } from "./cloud.functions";

let syncing: Promise<void> | null = null;

export function syncCloudPartyState() {
  if (syncing) return syncing;
  syncing = loadCloudPartyState()
    .then(({ scores, photos }) => {
      setState((state) => ({
        ...state,
        scoreEvents: scores.length ? scores : state.scoreEvents,
        photos: photos.length ? photos : state.photos,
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