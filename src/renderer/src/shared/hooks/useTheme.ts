import { useThemeStore } from "../../store/themeStore";

export const useTheme = () => {
  const { isDarkMode, toggleTheme, setTheme } = useThemeStore();
  return { isDarkMode, toggleTheme, setTheme };
};
