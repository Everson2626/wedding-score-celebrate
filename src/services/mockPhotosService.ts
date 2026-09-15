import { getState, setState } from "@/store/appStore";
import { photoRules } from "@/data/rules";
import type { Photo } from "@/types";
import { mockScoreService } from "./mockScoreService";
import { savePartyPhoto } from "./cloud.functions";

export interface AddPhotoResult {
  photo: Photo;
  scored: boolean;
  points: number;
  minutesToNext: number;
}

export const mockPhotosService = {
  rules() {
    return photoRules;
  },
  list(): Photo[] {
    return [...getState().photos].sort((a, b) => b.date.localeCompare(a.date));
  },
  listByUser(userId: string): Photo[] {
    return this.list().filter((p) => p.userId === userId);
  },
  lastScoredAt(userId: string): string | null {
    const scored = getState()
      .photos.filter((p) => p.userId === userId && p.scored)
      .sort((a, b) => b.date.localeCompare(a.date));
    return scored[0]?.date ?? null;
  },
  addPhoto(userId: string, userName: string, image: string): AddPhotoResult {
    const now = new Date();
    const last = this.lastScoredAt(userId);
    const diffMinutes = last ? (now.getTime() - new Date(last).getTime()) / 60_000 : Infinity;
    const scored = diffMinutes >= photoRules.photoIntervalMinutes;
    const photo: Photo = {
      id: `ph-live-${Date.now().toString(36)}`,
      userId,
      userName,
      image,
      date: now.toISOString(),
      scored,
      points: scored ? photoRules.photoPoints : 0,
    };
    setState((s) => ({ ...s, photos: [...s.photos, photo] }));
    void savePartyPhoto({ data: photo }).catch((error) => {
      console.error("Não foi possível salvar a foto na nuvem", error);
    });
    if (scored) {
      mockScoreService.addScore({
        userId,
        activityId: "photo",
        activityName: "Foto na festa",
        points: photoRules.photoPoints,
        type: "photo",
      });
    }
    return {
      photo,
      scored,
      points: photo.points,
      minutesToNext: scored ? photoRules.photoIntervalMinutes : Math.max(1, Math.ceil(photoRules.photoIntervalMinutes - diffMinutes)),
    };
  },
};
