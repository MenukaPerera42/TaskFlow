'use client';

import {
  useEffect,
  useId,
  useRef,
  type ReactNode,
} from 'react';

interface TaskModalProps {
  title: string;
  description?: string;
  children: ReactNode;
  onClose: () => void;
  busy?: boolean;
}

export function TaskModal({
  title,
  description,
  children,
  onClose,
  busy = false,
}: TaskModalProps) {
  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    const previousOverflow =
      document.body.style.overflow;

    dialog.showModal();

    document.body.style.overflow = 'hidden';

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      document.body.style.overflow =
        previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={
        description ? descriptionId : undefined
      }
      onCancel={(event) => {
        event.preventDefault();

        if (!busy) onClose();
      }}
      className="fixed inset-0 m-auto max-h-[92dvh] w-[calc(100%-24px)] max-w-[620px] overflow-y-auto rounded-[24px] border border-[#E5E7EB] bg-white p-0 text-[#101828] shadow-2xl backdrop:bg-[#101828]/30 backdrop:backdrop-blur-[3px]"
    >
      {/* Modal heading */}
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#E5E7EB] bg-white px-5 py-4 sm:px-6">
        <div>
          <h2
            id={titleId}
            className="text-xl font-semibold tracking-tight"
          >
            {title}
          </h2>

          {description && (
            <p
              id={descriptionId}
              className="mt-1 text-xs text-[#667085]"
            >
              {description}
            </p>
          )}
        </div>

        <button
          type="button"
          aria-label="Close dialog"
          disabled={busy}
          onClick={onClose}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2F4F7] text-[#667085] hover:bg-gray-200 disabled:opacity-50"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
      </div>

      {/* Modal content */}
      <div className="p-5 sm:p-6">
        {children}
      </div>
    </dialog>
  );
}