import { ReactNode, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

// react-native-web's Modal removes itself under React's strict mode.
export function Overlay({
  close,
  children,
}: {
  close: () => void;
  children: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const onClose = useRef(close);
  onClose.current = close;
  useEffect(() => {
    const before = document.activeElement;
    box.current?.focus();
    const onKey = (event: KeyboardEvent) =>
      event.key === 'Escape' && onClose.current();
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      if (before instanceof HTMLElement) before.focus();
    };
  }, []);
  return createPortal(
    <div
      ref={box}
      role="dialog"
      aria-modal
      tabIndex={-1}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10,
        display: 'flex',
        outline: 'none',
      }}
    >
      {children}
    </div>,
    document.body,
  );
}
