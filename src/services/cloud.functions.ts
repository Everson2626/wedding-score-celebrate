import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { Photo, ScoreEvent } from "@/types";

const scoreSchema = z.object({
  id: z.string().min(1).max(120),
  userId: z.string().min(1).max(80),
  activityId: z.string().min(1).max(120),
  activityName: z.string().min(1).max(240),
  points: z.number().int().min(0).max(100000),
  date: z.string().datetime(),
  type: z.enum(["quiz", "photo", "task", "tie", "shoe", "manual"]),
});

const photoSchema = z.object({
  id: z.string().min(1).max(120),
  userId: z.string().min(1).max(80),
  userName: z.string().min(1).max(160),
  image: z.string().min(1).max(12_000_000),
  date: z.string().datetime(),
  scored: z.boolean(),
  points: z.number().int().min(0).max(100000),
});

export const loadCloudPartyState = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const [{ data: scoreRows, error: scoreError }, { data: photoRows, error: photoError }] = await Promise.all([
    supabaseAdmin.from("score_events").select("id,user_id,activity_id,activity_name,points,event_date,type").order("event_date", { ascending: false }),
    supabaseAdmin.from("party_photos").select("id,user_id,user_name,image_path,event_date,scored,points").order("event_date", { ascending: false }),
  ]);
  if (scoreError) throw new Error(scoreError.message);
  if (photoError) throw new Error(photoError.message);

  const photos: Photo[] = await Promise.all((photoRows ?? []).map(async (row) => {
    let image = row.image_path;
    if (!image.startsWith("http://") && !image.startsWith("https://")) {
      const { data } = await supabaseAdmin.storage.from("wedding-photos").createSignedUrl(image, 60 * 60 * 6);
      image = data?.signedUrl ?? "";
    }
    return { id: row.id, userId: row.user_id, userName: row.user_name, image, date: row.event_date, scored: row.scored, points: row.points };
  }));

  const scores: ScoreEvent[] = (scoreRows ?? []).map((row) => ({
    id: row.id,
    userId: row.user_id,
    activityId: row.activity_id,
    activityName: row.activity_name,
    points: row.points,
    date: row.event_date,
    type: row.type as ScoreEvent["type"],
  }));
  return { scores, photos };
});

export const saveScoreEvent = createServerFn({ method: "POST" })
  .inputValidator((input) => scoreSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("score_events").upsert({
      id: data.id,
      user_id: data.userId,
      activity_id: data.activityId,
      activity_name: data.activityName,
      points: data.points,
      event_date: data.date,
      type: data.type,
    });
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const savePartyPhoto = createServerFn({ method: "POST" })
  .inputValidator((input) => photoSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    let imagePath = data.image;
    if (data.image.startsWith("data:image/")) {
      const match = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(data.image);
      if (!match) throw new Error("Formato de imagem inválido");
      const mime = match[1];
      const encoded = match[2];
      if (!mime || !encoded) throw new Error("Imagem incompleta");
      const bytes = Buffer.from(encoded, "base64");
      if (bytes.byteLength > 8 * 1024 * 1024) throw new Error("A foto deve ter no máximo 8 MB");
      const extension = mime === "image/png" ? "png" : mime === "image/webp" ? "webp" : "jpg";
      imagePath = `${data.userId}/${data.id}.${extension}`;
      const { error: uploadError } = await supabaseAdmin.storage.from("wedding-photos").upload(imagePath, bytes, { contentType: mime, upsert: true });
      if (uploadError) throw new Error(uploadError.message);
    }
    const { error } = await supabaseAdmin.from("party_photos").upsert({
      id: data.id,
      user_id: data.userId,
      user_name: data.userName,
      image_path: imagePath,
      event_date: data.date,
      scored: data.scored,
      points: data.points,
    });
    if (error) throw new Error(error.message);
    return { ok: true };
  });