"use client";

import { useActionState } from "react";
import { createDeckAction } from "./actions";
import { INPUT, PRIMARY_BUTTON } from "./styles";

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
          className={INPUT}
        />
        <button
          type="submit"
          disabled={pending}
          className={PRIMARY_BUTTON}
        >
          {pending ? "Saving…" : "Save"}
        </button>
      </div>
      <p id="name-error" aria-live="polite" className="text-danger">
        {state.error}
      </p>
    </form>
  );
}
