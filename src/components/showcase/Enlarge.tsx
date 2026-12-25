"use client";

import { useRef, type ReactNode } from "react";

/**
 * Opens a screenshot larger, in the browser's own dialog: Escape closes it
 * and focus returns to where it was. Without JavaScript the link opens the
 * image file. On phones the picture keeps a readable width and scrolls.
 */
export default function Enlarge({
  picture,
  children,
  className = "",
}: {
  picture: { src: string; width: number; height: number; alt: string };
  children: ReactNode;
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <a
        href={picture.src}
        className={className}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || !dialog.current?.showModal) return;
          e.preventDefault();
          // The picture loads only when someone asks for it.
          const img = dialog.current.querySelector("img");
          if (img && !img.getAttribute("src")) img.src = picture.src;
          dialog.current.showModal();
        }}
      >
        {children}
      </a>
      <dialog
        ref={dialog}
        aria-label="Larger picture"
        className="m-auto max-h-[92dvh] w-[min(96vw,100rem)] max-w-none overflow-hidden rounded-2xl bg-paper p-0 text-ink backdrop:bg-ink/80"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        <div className="flex max-h-[92dvh] flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-2 text-small text-ink/75">
            <span>Design prototype. Simulated data.</span>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="min-h-11 rounded-lg px-3 text-body font-medium text-teal-deep hover:bg-ink/5"
            >
              Close
            </button>
          </div>
          <div tabIndex={0} role="region" aria-label="Picture, scrolls sideways on small screens" className="overflow-auto overscroll-contain">
            {/* A plain image: the full file, only fetched when opened. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={picture.alt} width={picture.width} height={picture.height} className="h-auto w-full min-w-[60rem]" />
          </div>
        </div>
      </dialog>
    </>
  );
}
