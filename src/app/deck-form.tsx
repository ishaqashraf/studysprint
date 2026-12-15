"use client";

import { useActionState } from "react";
import { createDeckAction } from "./actions";

export function DeckForm() {
  const [state, formAction, pending] = useActionState(createDeckAction, {
    name: "",
    error: null,
  });

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <label htmlFor="name" className="font-medium">
        Deck name
      </label>
      <div className="flex gap-2">
        {/* No maxLength here: it would silently cut long names instead of showing the error. */}
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="off"
          defaultValue={state.name}
          aria-invalid={state.error !== null}
          aria-describedby="name-error"
          className="min-w-0 flex-1 rounded border border-gray-400 px-3 py-2"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-blue-700 px-4 py-2 font-medium text-white disabled:opacity-60"
        >
          {pending ? "Saving…" : "Save"}
        </button>
      </div>
      <p id="name-error" aria-live="polite" className="text-red-700">
        {state.error}
      </p>
    </form>
  );
}
