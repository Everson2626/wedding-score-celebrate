import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Camera, ImagePlus, X } from "lucide-react";
import { toast } from "sonner";
import { BigButton, EmptyState, PageHeader, Tile, formatPoints } from "@/components/ui-kit";
import { showPointsBurst } from "@/components/PointsBurst";
import { mockPhotosService } from "@/services";
import { useSession } from "@/hooks/useSession";
import { formatDateTime } from "@/data/eventClock";
import type { Photo } from "@/types";

export const Route = createFileRoute("/app/fotos")({
  head: () => ({
    meta: [
      { title: "Fotos da festa — Pontuação da Festa" },
      { name: "description", content: "Tire fotos durante o casamento e ganhe 50 pontos a cada 10 minutos." },
      { property: "og:title", content: "Fotos da festa — Pontuação da Festa" },
      { property: "og:description", content: "Galeria colaborativa dos convidados com pontos por foto." },
    ],
  }),
  component: Fotos,
});

function Fotos() {
  const { user, state } = useSession();
  const [cameraOpen, setCameraOpen] = useState(false);
  const [preview, setPreview] = useState<Photo | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const rules = mockPhotosService.rules();
  const photos = mockPhotosService.list();
  void state;

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  async function openCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      streamRef.current = stream;
      setCameraOpen(true);
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          void videoRef.current.play();
        }
      });
    } catch {
      toast.info("Câmera indisponível", { description: "Escolha uma foto do seu dispositivo." });
      fileRef.current?.click();
    }
  }

  function closeCamera() {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setCameraOpen(false);
  }

  function register(image: string) {
    if (!user) return;
    const result = mockPhotosService.addPhoto(user.id, user.name, image);
    if (result.scored) {
      showPointsBurst(result.points, "Foto registrada");
      toast.success(`+${result.points} pontos pela foto!`);
    } else {
      toast.info("Foto salva na galeria", {
        description: `Você só ganha pontos a cada ${rules.photoIntervalMinutes} minutos. Faltam ${result.minutesToNext} min.`,
      });
    }
  }

  function capture() {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 720;
    canvas.height = video.videoHeight || 960;
    canvas.getContext("2d")?.drawImage(video, 0, 0, canvas.width, canvas.height);
    register(canvas.toDataURL("image/jpeg", 0.8));
    closeCamera();
  }

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => register(String(reader.result));
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  if (!user) return null;

  return (
    <div className="animate-rise-in">
      <PageHeader eyebrow="Galeria" title="Fotos da festa" />

      <Tile className="bg-brand text-primary-foreground">
        <p className="eyebrow text-primary-foreground/80">Regra das fotos</p>
        <p className="mt-1 font-display text-xl font-bold">
          +{rules.photoPoints} pontos a cada {rules.photoIntervalMinutes} minutos
        </p>
        <p className="mt-1 text-sm text-primary-foreground/80">
          Fotos fora do intervalo continuam na galeria, mas sem pontos.
        </p>
      </Tile>

      {cameraOpen ? (
        <div className="mt-4 space-y-3">
          <video ref={videoRef} playsInline muted className="w-full border-2 border-brand bg-foreground" />
          <div className="grid gap-2 sm:grid-cols-2">
            <BigButton onClick={capture}>
              <Camera className="h-5 w-5" aria-hidden /> Tirar foto
            </BigButton>
            <BigButton variant="ghost" onClick={closeCamera}>
              Cancelar
            </BigButton>
          </div>
        </div>
      ) : (
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <BigButton onClick={openCamera}>
            <Camera className="h-5 w-5" aria-hidden /> Tirar foto
          </BigButton>
          <BigButton variant="outline" onClick={() => fileRef.current?.click()}>
            <ImagePlus className="h-5 w-5" aria-hidden /> Escolher do celular
          </BigButton>
        </div>
      )}
      <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onFile} aria-label="Selecionar foto" />

      <h2 className="mt-8 font-display text-lg font-bold">Galeria ({photos.length})</h2>
      {photos.length === 0 ? (
        <div className="mt-3">
          <EmptyState title="Nenhuma foto ainda" description="Seja o primeiro a registrar um momento da festa." />
        </div>
      ) : (
        <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {photos.map((photo) => (
            <li key={photo.id}>
              <button
                onClick={() => setPreview(photo)}
                className="group relative block w-full overflow-hidden border border-border"
              >
                <img
                  src={photo.image}
                  alt={`Foto de ${photo.userName} na festa`}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform group-hover:scale-105"
                />
                {photo.scored ? (
                  <span className="absolute left-0 top-0 bg-brand px-2 py-1 font-display text-[0.6rem] font-bold uppercase text-primary-foreground">
                    +{photo.points}
                  </span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      )}

      {preview ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/90 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setPreview(null)}
        >
          <div className="w-full max-w-md bg-background" onClick={(e) => e.stopPropagation()}>
            <img src={preview.image} alt={`Foto de ${preview.userName}`} className="w-full object-contain" />
            <div className="flex items-start justify-between gap-3 p-4">
              <div>
                <p className="font-display font-bold">{preview.userName}</p>
                <p className="text-sm text-muted-foreground">{formatDateTime(preview.date)}</p>
                <p className="mt-1 text-sm text-brand">
                  {preview.scored ? `+${formatPoints(preview.points)} pontos` : "Sem pontos (intervalo de 10 min)"}
                </p>
              </div>
              <button onClick={() => setPreview(null)} aria-label="Fechar" className="p-2">
                <X className="h-6 w-6" aria-hidden />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
