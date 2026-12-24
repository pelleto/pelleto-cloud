import { ReactNode } from 'react';
import { Modal } from 'react-native';

// Draws above everything, tab bar included.
export function Overlay({
  close,
  children,
}: {
  close: () => void;
  children: ReactNode;
}) {
  return (
    <Modal visible transparent animationType="none" onRequestClose={close}>
      {children}
    </Modal>
  );
}
