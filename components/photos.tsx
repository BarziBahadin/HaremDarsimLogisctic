"use client";

import Image from "next/image";
import {
  useCallback,
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { photos, localizePhoto, type WorkPhoto } from "@/lib/site-config";

import { useLocale } from "./locale";

const PhotoContext = createContext<
  ((index: number, button: HTMLButtonElement) => void) | null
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

function PhotoMedia({ photo, sizes }: { photo: WorkPhoto; sizes: string }) {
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
  const { locale, ui } = useLocale();
  const [index, setIndex] = useState<number | null>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const photo = index === null ? null : localizePhoto(photos[index], locale);
  const openPhoto = useCallback(
    (nextIndex: number, button: HTMLButtonElement) => {
      trigger.current = button;
      setIndex(nextIndex);
    },
    [],
  );
  useEffect(() => {
    if (index !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [index]);
  function move(direction: number) {
    setIndex((current) =>
      current === null
        ? null
        : (current + direction + photos.length) % photos.length,
    );
  }
  return (
    <PhotoContext value={openPhoto}>
      {children}
      <dialog
        ref={dialog}
        className="photo-dialog"
        aria-labelledby="photo-title"
        aria-describedby="photo-description"
        onClose={() => {
          setIndex(null);
          trigger.current?.focus();
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
          )
            event.currentTarget.close();
        }}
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
        {photo ? (
          <>
            <div className="dialog-header">
              <span>{photo.category}</span>
              <button
                type="button"
                aria-label={ui.photo.closeLabel}
                onClick={() => dialog.current?.close()}
              >
                {ui.photo.close} <span aria-hidden="true">×</span>
              </button>
            </div>
            <div className="dialog-media">
              <PhotoMedia
                key={photo.id}
                photo={photo}
                sizes="(max-width: 850px) calc(100vw - 32px), 850px"
              />
            </div>
            <div className="dialog-caption">
              <h2 id="photo-title">{photo.title}</h2>
              <p id="photo-description">
                {photo.src
                  ? photo.caption
                  : `${ui.photo.placeholderDescription} ${photo.caption}`}
              </p>
            </div>
            <div className="dialog-navigation">
              <button type="button" onClick={() => move(-1)}>
                {locale === "ar" ? "→" : "←"} {ui.photo.previous}
              </button>
              <span className="photo-position" aria-live="polite">
                <bdi dir="ltr">
                  {new Intl.NumberFormat(locale).format(index! + 1)} /{" "}
                  {new Intl.NumberFormat(locale).format(photos.length)}
                </bdi>
              </span>
              <button type="button" onClick={() => move(1)}>
                {ui.photo.next} {locale === "ar" ? "←" : "→"}
              </button>
            </div>
          </>
        ) : null}
      </dialog>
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
  const { locale, ui } = useLocale();
  const openPhoto = useContext(PhotoContext)!;
  const index = photos.findIndex((photo) => photo.id === photoId);
  const record = photos[index];
  if (!record) return null;
  const photo = localizePhoto(record, locale);
  return (
    <button
      className="photo-button"
      type="button"
      aria-haspopup="dialog"
      aria-label={`${ui.photo.enlarge} ${photo.title}${photo.src ? "" : ` ${ui.photo.placeholderLabel}`}`}
      onClick={(event) => openPhoto(index, event.currentTarget)}
    >
      <PhotoMedia
        photo={photo}
        sizes={
          children
            ? "(max-width: 671px) calc(100vw - 40px), (max-width: 1023px) 50vw, 400px"
            : "(max-width: 520px) calc(100vw - 40px), (max-width: 1336px) 50vw, 608px"
        }
      />
      {children}
    </button>
  );
}

export function PhotoGallery() {
  const { locale, ui } = useLocale();
  return (
    <ul className="gallery-grid" id="gallery" aria-label={ui.photo.gallery}>
      {photos.map((photo) => (
        <li className="gallery-item" key={photo.id}>
          <PhotoButton photoId={photo.id}>
            <span className="photo-caption">
              <span>{localizePhoto(photo, locale).title}</span>
              <span aria-hidden="true">↗</span>
            </span>
          </PhotoButton>
        </li>
      ))}
    </ul>
  );
}
