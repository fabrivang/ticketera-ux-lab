"use client";
import {
  useSyncExternalStore,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Image from "next/image";
import { X, Languages } from "lucide-react";
import type { EventItem, Translate } from "./program";

function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  return () => window.removeEventListener("storage", update);
}
function preference() {
  try {
    return localStorage.getItem("lab-language") === "en";
  } catch {
    return false;
  }
}
export function useLanguage() {
  const saved = useSyncExternalStore(subscribe, preference, () => false);
  const [override, setOverride] = useState<boolean>();
  const english = override ?? saved;
  const t: Translate = (es, en) => (english ? en : es);
  const control = (
    <button
      className="language"
      aria-label={t("Cambiar a inglés", "Switch to Spanish")}
      onClick={() => {
        setOverride(!english);
        try {
          localStorage.setItem("lab-language", english ? "es" : "en");
        } catch {
          /* Session-only preference when storage is disabled. */
        }
      }}
    >
      <Languages size={17} />
      {english ? "EN" : "ES"}
    </button>
  );
  return { t, control };
}
export function Art({
  item,
  eager = false,
}: {
  item: EventItem;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <span
      aria-hidden
      className={"artwork " + (item.image === "frecuencia" ? "vertical" : "")}
    >
      {item.image && !failed ? (
        <Image
          src={"/" + item.image + ".jpg"}
          fill
          onLoad={({ currentTarget: image }) => {
            const ratio = image.naturalWidth / image.naturalHeight;
            image.dataset.format =
              ratio < 0.95
                ? "portrait"
                : ratio <= 1.05
                  ? "square"
                  : "landscape";
          }}
          alt=""
          sizes={
            eager
              ? "(max-width: 700px) 95vw, 76vw"
              : "(max-width: 700px) 94vw, 360px"
          }
          loading={eager ? "eager" : "lazy"}
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="print">{item.title}</span>
      )}
    </span>
  );
}
export function Dialog({
  close,
  t,
  children,
}: {
  close: () => void;
  t: Translate;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-labelledby="dialog-heading"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="dialogBody">
        <button
          className="round dismissEvent"
          aria-label={t("Cerrar", "Close")}
          onClick={close}
        >
          <X />
        </button>
        {children}
      </div>
    </dialog>
  );
}
