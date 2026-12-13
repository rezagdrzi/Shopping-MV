"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { IconClose } from "./Icons";

export function Dialog({ id, open, onClose, label, children, side = false, mobileOnly = false, dark = false }: {
  id?: string;
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
  side?: boolean;
  mobileOnly?: boolean;
  dark?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      // Put initial focus on a visible dismissal control; the browser restores it on close.
      dialog.showModal();
      closeButton.current?.focus({ preventScroll: true });
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!mobileOnly || !open) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const dismiss = () => { if (desktop.matches) ref.current?.close(); };
    dismiss();
    desktop.addEventListener("change", dismiss);
    return () => desktop.removeEventListener("change", dismiss);
  }, [mobileOnly, open]);

  return (
    <dialog
      ref={ref}
      id={id}
      aria-label={label}
      className={`mv-dialog${side ? " mv-dialog--side" : ""}${dark ? " mv-dialog--dark" : ""}`}
      onClose={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
    >
      <div className="mv-dialog-inner">
        <div className="mv-dialog-head">
          <h2>{label}</h2>
          <button type="button" ref={closeButton} className="mv-icon" aria-label="بستن" onClick={() => ref.current?.close()}><IconClose size={20} /></button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
