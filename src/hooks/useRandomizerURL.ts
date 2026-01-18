import { useSearchParams } from 'react-router-dom';
import { useCallback } from 'react';

/**
 * State encoded in the URL for shareable combinations.
 */
export interface CombinationState {
  /** Array of section references (exampleId + sectionId) */
  sections: Array<{ exampleId: string; sectionId: string }>;
  /** IDs of locked sections */
  locks: string[];
}

/**
 * Encode state to URL-safe base64 string.
 * Uses encodeURIComponent for Unicode safety.
 */
function encodeState(state: CombinationState): string {
  const json = JSON.stringify(state);
  return btoa(unescape(encodeURIComponent(json)));
}

/**
 * Decode state from URL-safe base64 string.
 * Returns null if decoding fails.
 */
function decodeState(encoded: string): CombinationState | null {
  try {
    const json = decodeURIComponent(escape(atob(encoded)));
    return JSON.parse(json);
  } catch {
    return null;
  }
}

/**
 * Hook for syncing randomizer state with URL search params.
 *
 * Uses ?c=base64_encoded_json format for the combination state.
 * Preserves existing 'tab' param when setting combination.
 * Uses replace: true to avoid browser history pollution on every shuffle.
 */
export function useRandomizerURL() {
  const [searchParams, setSearchParams] = useSearchParams();

  /**
   * Read combination state from URL.
   * Returns null if 'c' param is missing or invalid.
   */
  const getCombinationFromURL = useCallback((): CombinationState | null => {
    const encoded = searchParams.get('c');
    if (!encoded) return null;
    return decodeState(encoded);
  }, [searchParams]);

  /**
   * Write combination state to URL.
   * Preserves existing 'tab' param when setting.
   * Uses replace: true to avoid history pollution.
   */
  const setCombinationToURL = useCallback(
    (state: CombinationState): void => {
      const encoded = encodeState(state);
      const tab = searchParams.get('tab');

      // Build new params, preserving tab if present
      const newParams: Record<string, string> = { c: encoded };
      if (tab) {
        newParams.tab = tab;
      }

      setSearchParams(newParams, { replace: true });
    },
    [searchParams, setSearchParams]
  );

  /**
   * Remove combination state from URL.
   * Preserves existing 'tab' param.
   */
  const clearCombinationURL = useCallback((): void => {
    const tab = searchParams.get('tab');

    if (tab) {
      setSearchParams({ tab }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  return {
    getCombinationFromURL,
    setCombinationToURL,
    clearCombinationURL,
  };
}
