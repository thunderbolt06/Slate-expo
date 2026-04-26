import { useWindowDimensions } from 'react-native';

// Match Tailwind defaults so styles and JS branches agree.
export const BREAKPOINTS = { sm: 640, md: 768, lg: 1024, xl: 1280, '2xl': 1536 } as const;
export type BP = keyof typeof BREAKPOINTS;

export function useBreakpoint() {
  const { width } = useWindowDimensions();
  const is = (bp: BP) => width >= BREAKPOINTS[bp];
  return {
    width,
    isSm: is('sm'),
    isMd: is('md'),
    isLg: is('lg'),
    isXl: is('xl'),
    is2xl: is('2xl'),
    /** True on desktop-class viewports — sidebar layout. */
    isDesktop: is('lg'),
  };
}
