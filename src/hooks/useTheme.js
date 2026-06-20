import { useEffect } from 'react';
import { useGlobal } from '../context/GlobalContext.jsx';

export function useTheme() {
  const { theme, setTheme } = useGlobal();

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggle = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  return { theme, toggle };
}
