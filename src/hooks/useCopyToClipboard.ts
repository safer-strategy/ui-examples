/**
 * useCopyToClipboard Hook
 *
 * Provides clipboard write functionality with success state tracking.
 * Uses the modern Clipboard API (navigator.clipboard.writeText).
 *
 * @see https://usehooks-ts.com/react-hook/use-copy-to-clipboard for pattern reference
 */

import { useCallback, useState } from 'react';

/** The most recently copied text, or null if nothing copied yet */
type CopiedValue = string | null;

/** Async function that copies text and returns success/failure */
type CopyFn = (text: string) => Promise<boolean>;

/**
 * Hook for copying text to clipboard with state tracking.
 *
 * @returns Tuple of [copiedText, copy]
 *   - copiedText: The last successfully copied text, or null
 *   - copy: Async function to copy text, returns true on success
 *
 * @example
 * const [copiedText, copy] = useCopyToClipboard();
 *
 * const handleCopy = async () => {
 *   const success = await copy('Hello, World!');
 *   if (success) {
 *     console.log('Copied:', copiedText);
 *   }
 * };
 */
export function useCopyToClipboard(): [CopiedValue, CopyFn] {
  const [copiedText, setCopiedText] = useState<CopiedValue>(null);

  const copy: CopyFn = useCallback(async (text: string) => {
    // Check for clipboard support (requires secure context: HTTPS or localhost)
    if (!navigator?.clipboard) {
      console.warn('Clipboard API not available. Requires secure context (HTTPS or localhost).');
      return false;
    }

    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(text);
      return true;
    } catch (error) {
      console.warn('Failed to copy to clipboard:', error);
      setCopiedText(null);
      return false;
    }
  }, []);

  return [copiedText, copy];
}
