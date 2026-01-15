import { ThemeProvider } from './ThemeContext';
import { CurrentUserProvider } from './CurrentUserContext';

export function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <CurrentUserProvider>
        {children}
      </CurrentUserProvider>
    </ThemeProvider>
  );
}