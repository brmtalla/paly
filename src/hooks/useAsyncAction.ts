import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Wraps an async handler so it can never run twice at once.
 *
 * A `useState` "busy" flag is not enough on its own. `disabled` only takes
 * effect on the next render, so two taps inside the same frame both get past
 * the check — and for an upload or a synthesis that means two sets of study
 * materials from one file. Worse, handlers that open a native sheet first
 * (`DocumentPicker`) do not even reach their `setBusy(true)` until the user
 * dismisses it, leaving the button live the whole time the sheet is up.
 *
 * The ref latch below is set synchronously, before any `await`, so the second
 * tap is dropped on the spot. `pending` exists only to drive the spinner and
 * the `disabled` prop; it is never what prevents re-entry.
 *
 * Errors still propagate — the latch releases in `finally`, so a failed
 * action is retryable. Wrapped handlers are expected to surface their own
 * failures, as every caller here already does.
 */
export function useAsyncAction<Args extends unknown[]>(
  action: (...args: Args) => Promise<unknown>
): [(...args: Args) => Promise<void>, boolean] {
  const inFlight = useRef(false);
  const isMounted = useRef(true);
  const [pending, setPending] = useState(false);

  useEffect(
    () => () => {
      isMounted.current = false;
    },
    []
  );

  const run = useCallback(
    async (...args: Args) => {
      if (inFlight.current) return;
      inFlight.current = true;
      setPending(true);
      try {
        await action(...args);
      } finally {
        inFlight.current = false;
        // The screen can be gone by now (upload finishes after a back-swipe).
        // Setting state then is only a warning, but keeping the logs clean
        // makes the real ones easier to see.
        if (isMounted.current) {
          setPending(false);
        }
      }
    },
    [action]
  );

  return [run, pending];
}
