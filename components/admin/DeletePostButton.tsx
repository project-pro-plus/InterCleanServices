"use client";

import { useRef } from "react";
import { useFormStatus } from "react-dom";
import { deletePostAction } from "@/app/icsadm/actions";
import { Icon } from "@/components/ui/Icon";

function ConfirmButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn bg-red-700 text-white hover:bg-red-800" disabled={pending}>
      {pending ? "Deleting..." : "Yes, delete"}
    </button>
  );
}

/** Delete with a confirmation dialog. */
export function DeletePostButton({ id, title }: { id: string; title: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
        aria-label={`Delete ${title}`}
      >
        <Icon name="trash" className="size-4" /> Delete
      </button>
      <dialog ref={dialogRef} className="m-auto w-[min(28rem,calc(100vw-2rem))] rounded-2xl p-0 shadow-lift backdrop:bg-ink/50" aria-labelledby={`del-${id}`}>
        <form action={deletePostAction} className="p-6">
          <input type="hidden" name="id" value={id} />
          <h2 id={`del-${id}`} className="text-xl">
            Delete this post?
          </h2>
          <p className="mt-3 text-body">
            &ldquo;{title}&rdquo; will be permanently deleted and removed from the website. This cannot be undone.
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <button type="button" className="btn-outline" onClick={() => dialogRef.current?.close()}>
              Cancel
            </button>
            <ConfirmButton />
          </div>
        </form>
      </dialog>
    </>
  );
}
