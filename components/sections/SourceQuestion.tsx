"use client";

import { useSyncExternalStore } from "react";
import { peekAttribution } from "@/lib/attribution-capture";
import { classifySource, DECLARED_LABELS, DECLARED_SOURCES, type DeclaredSource } from "@/lib/lead-source";

const noopSubscribe = () => () => {};
/** Ask only when detection is not enough (direct, referral, unknown). */
const shouldAsk = () => !classifySource(peekAttribution()).certain;
/** Server render never shows it: the decision needs sessionStorage. */
const serverSnapshot = () => false;

/**
 * "How did you hear about us?" Optional, one tap, shown only when the session
 * attribution is uncertain: patients who arrive from a tagged ad are not asked.
 * The answer travels as `declaredSource`, separate from the detected source,
 * which the server computes on its own.
 */
export function SourceQuestion({
  idPrefix,
  value,
  onChange,
}: {
  idPrefix: string;
  value: DeclaredSource | undefined;
  onChange: (value: DeclaredSource | undefined) => void;
}) {
  const show = useSyncExternalStore(noopSubscribe, shouldAsk, serverSnapshot);
  if (!show) return null;

  return (
    <fieldset className="form-source">
      <legend className="form-field-label">
        How did you hear about us? <span className="form-optional">(optional)</span>
      </legend>
      <div className="form-source-options">
        {DECLARED_SOURCES.map((option) => {
          const id = `${idPrefix}-source-${option}`;
          return (
            <span key={option} className="form-source-option">
              <input
                type="radio"
                id={id}
                name={`${idPrefix}-declaredSource`}
                value={option}
                checked={value === option}
                onChange={() => onChange(option)}
                // Tapping the selected option again clears it: the answer is optional.
                onClick={() => {
                  if (value === option) onChange(undefined);
                }}
              />
              <label htmlFor={id}>{DECLARED_LABELS[option]}</label>
            </span>
          );
        })}
      </div>
    </fieldset>
  );
}
