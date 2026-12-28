import { useEffect } from 'react';
import { BRAND } from '../constants/brand.ts';

export default function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title === '' ? BRAND : `${title} | ${BRAND}`;
  }, [title]);
}
