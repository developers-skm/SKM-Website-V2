import { useCallback, useEffect, useRef, useState } from 'react';

// Open/close behaviour shared by the dropdown and the calendar: closes on an
// outside click or when focus leaves, and opens upwards when there is not
// enough room below the trigger.
export default function usePopover(panelHeight) {
  const [isOpen, setIsOpen] = useState(false);
  const [opensUp, setOpensUp] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);

  const open = useCallback(() => {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (rect) {
      const below = window.innerHeight - rect.bottom;
      setOpensUp(below < panelHeight && rect.top > below);
    }
    setIsOpen(true);
  }, [panelHeight]);

  const close = useCallback((restoreFocus = false) => {
    setIsOpen(false);
    if (restoreFocus) triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleOutside = (event) => {
      if (!rootRef.current?.contains(event.target)) setIsOpen(false);
    };
    document.addEventListener('pointerdown', handleOutside);
    document.addEventListener('focusin', handleOutside);
    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      document.removeEventListener('focusin', handleOutside);
    };
  }, [isOpen]);

  return { isOpen, opensUp, open, close, rootRef, triggerRef };
}
