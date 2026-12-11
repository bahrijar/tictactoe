import { useEffect, useRef } from "react";
import { LABELS } from "@/lib/constants";
import { Button } from "./ui/button";

type ConfirmDialogProps = {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
};

/**
 * Modal confirmation on native <dialog>: Esc cancels, focus returns to the trigger, Cancel is focused first.
 * @example <ConfirmDialog open={open} title="Delete?" description="..." confirmLabel="Delete" onConfirm={f} onCancel={close} />
 */
export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      cancel.current?.focus();
    } else if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      onClose={onCancel}
      aria-labelledby="confirm-title"
      aria-describedby="confirm-body"
      className="m-auto w-[min(22rem,calc(100%-2rem))] rounded-md border border-ink/30 bg-paper p-5 text-ink backdrop:bg-ink/40"
    >
      <h2 id="confirm-title" className="text-lg font-semibold">
        {title}
      </h2>
      <p id="confirm-body" className="mt-1 text-sm text-ink/80">
        {description}
      </p>
      <div className="mt-5 flex justify-end gap-3">
        <Button ref={cancel} variant="outline" onClick={onCancel}>
          {LABELS.cancel}
        </Button>
        <Button onClick={onConfirm}>{confirmLabel}</Button>
      </div>
    </dialog>
  );
}
