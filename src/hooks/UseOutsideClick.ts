import { useEffect, type RefObject } from 'react';

// a click outside the box or Escape closes what is open
export default function useOutsideClick(boxRef: RefObject<HTMLElement | null>, onClose: () => void) {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!boxRef.current?.contains(event.target as Node)) {
        onClose();
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);
}
