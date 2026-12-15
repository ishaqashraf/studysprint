"use client";

import { useActionState } from "react";
import { INPUT, SECONDARY_BUTTON } from "@/app/styles";
import { createCardAction } from "./actions";

export function CardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    createCardAction.bind(null, deckId),
    {
      front: "",
      back: "",
      errors: { front: null, back: null },
      saveError: null,
    },
  );

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <CardField
        name="front"
        label="Front (question)"
        value={state.front}
        error={state.errors.front}
      />
      <CardField
        name="back"
        label="Back (answer)"
        value={state.back}
        error={state.errors.back}
      />
      <button
        type="submit"
        disabled={pending}
        className={`${SECONDARY_BUTTON} self-start`}
      >
        {pending ? "Saving…" : "Add card"}
      </button>
      <p aria-live="polite" className="text-danger">
        {state.saveError}
      </p>
    </form>
  );
}

type CardFieldProps = {
  name: string;
  label: string;
  value: string;
  error: string | null;
};

function CardField({ name, label, value, error }: CardFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="font-medium">
        {label}
      </label>
      {/* No maxLength here: it would silently cut long text instead of showing the error. */}
      <input
        id={name}
        name={name}
        type="text"
        autoComplete="off"
        defaultValue={value}
        aria-invalid={error !== null}
        aria-describedby={`${name}-error`}
        className={INPUT}
      />
      <p id={`${name}-error`} aria-live="polite" className="text-danger">
        {error}
      </p>
    </div>
  );
}
