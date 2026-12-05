"use client";

import Image from "next/image";
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { Button } from "@ui-sdk/react/button";
import {
  createDialogController,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog";
import type { LocalizedPhoto } from "@/lib/site-config";

import { useLocale } from "./locale";

const PhotoContext = createContext<
  ReturnType<typeof createDialogController<number>> | null
>(null);

function PhotoPlaceholder() {
  const { ui } = useLocale();
  return (
    <div className="photo-placeholder">
      <svg className="placeholder-icon" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M5 9h6l2-3h6l2 3h6v17H5z" />
        <circle cx="16" cy="17" r="5" />
        <path d="M23 12h1" />
      </svg>
      <span className="placeholder-label">{ui.photo.placeholder}</span>
    </div>
  );
}

function PhotoMedia({
  photo,
  sizes,
  loading = "lazy",
}: {
  photo: LocalizedPhoto;
  sizes: string;
  loading?: "lazy" | "eager";
}) {
  const { ui } = useLocale();
  const [failed, setFailed] = useState(false);
  return photo.src && !failed ? (
    <div className="photo-media">
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width ?? 1200}
        height={photo.height ?? 750}
        sizes={sizes}
        loading={loading}
        style={{ objectPosition: photo.position }}
        onError={() => setFailed(true)}
      />
      {photo.illustrative ? (
        <span className="photo-badge">{ui.photo.illustrative}</span>
      ) : null}
    </div>
  ) : (
    <PhotoPlaceholder />
  );
}

export function PhotoProvider({ children }: { children: ReactNode }) {
  const { locale, ui, photos } = useLocale();
  const [viewer] = useState(() => createDialogController<number>());
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  function move(direction: number) {
    setIndex((current) =>
      (current + direction + photos.length) % photos.length,
    );
  }
  return (
    <PhotoContext value={viewer}>
      {children}
      <Dialog
        controller={viewer}
        onPayloadChange={(value) => setIndex(value as number)}
        onOpenChange={(open) => {
          if (open) setIndex(viewer.getPayload() ?? 0);
        }}
      >
        <DialogContent
          className="photo-dialog"
          keepMounted
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") {
              event.preventDefault();
              move(locale === "ar" ? -1 : 1);
            }
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              move(locale === "ar" ? 1 : -1);
            }
          }}
        >
          {(state) => photo ? (
            <>
              <div className="dialog-header">
                <span>{photo.category}</span>
                <DialogClose
                  type="button"
                  aria-label={ui.photo.closeLabel}
                >
                  {ui.photo.close} <span aria-hidden="true">×</span>
                </DialogClose>
              </div>
              <div className="dialog-media">
                {state.open ? (
                  <PhotoMedia
                    key={photo.id}
                    photo={photo}
                    sizes="(max-width: 850px) calc(100vw - 32px), 850px"
                    loading="eager"
                  />
                ) : null}
              </div>
              <div className="dialog-caption">
                <DialogTitle id="photo-title">{photo.title}</DialogTitle>
                <DialogDescription id="photo-description">
                  {photo.src
                    ? photo.caption
                    : `${ui.photo.placeholderDescription} ${photo.caption}`}
                </DialogDescription>
              </div>
              <div className="dialog-navigation">
                <Button type="button" onClick={() => move(-1)}>
                  {locale === "ar" ? "→" : "←"} {ui.photo.previous}
                </Button>
                <span className="photo-position" aria-live="polite">
                  <bdi dir="ltr">
                    {new Intl.NumberFormat(locale).format(index + 1)} /{" "}
                    {new Intl.NumberFormat(locale).format(photos.length)}
                  </bdi>
                </span>
                <Button type="button" onClick={() => move(1)}>
                  {ui.photo.next} {locale === "ar" ? "←" : "→"}
                </Button>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </PhotoContext>
  );
}

export function PhotoButton({
  photoId,
  children,
}: {
  photoId: string;
  children?: ReactNode;
}) {
  const { ui, photos } = useLocale();
  const viewer = useContext(PhotoContext)!;
  const index = photos.findIndex((photo) => photo.id === photoId);
  const photo = photos[index];
  if (!photo) return null;
  return (
    <DialogTrigger
      controller={viewer}
      payload={index}
      className="photo-button"
      type="button"
      aria-label={`${ui.photo.enlarge} ${photo.title}${photo.src ? "" : ` ${ui.photo.placeholderLabel}`}`}
    >
      <PhotoMedia
        photo={photo}
        sizes={
          children
            ? "(max-width: 671px) calc(100vw - 40px), (max-width: 1023px) 50vw, 508px"
            : "(max-width: 520px) calc(100vw - 40px), (max-width: 1336px) 50vw, 608px"
        }
      />
      {children}
    </DialogTrigger>
  );
}

export function PhotoGallery() {
  const { ui, photos } = useLocale();
  return (
    <ul className="gallery-grid" id="gallery" aria-label={ui.photo.gallery}>
      {photos.map((photo) => (
        <li className="gallery-item" key={photo.id}>
          <PhotoButton photoId={photo.id}>
            <span className="photo-caption">
              <span>{photo.title}</span>
              <span aria-hidden="true">↗</span>
            </span>
          </PhotoButton>
        </li>
      ))}
    </ul>
  );
}
