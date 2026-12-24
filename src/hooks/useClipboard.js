import { useCallback, useEffect, useState } from 'react';

export function useClipboard(resetDelay = 2000) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!copied && !error) return;
    const timer = setTimeout(() => {
      setCopied(false);
      setError(false);
    }, resetDelay);
    return () => clearTimeout(timer);
  }, [copied, error, resetDelay]);

  const copy = useCallback(async (text) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const input = document.createElement('textarea');
        input.value = text;
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        const didCopy = document.execCommand('copy');
        document.body.removeChild(input);
        if (!didCopy) throw new Error('Copy failed');
      }
      setError(false);
      setCopied(true);
    } catch {
      setCopied(false);
      setError(true);
    }
  }, []);

  return { copied, error, copy };
}
