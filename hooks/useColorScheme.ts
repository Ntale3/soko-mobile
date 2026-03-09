import { useEffect, useState } from "react";

import { useColorScheme as useColorSchemeNative } from "nativewind";

export const useColorScheme = () => {
  const { colorScheme, setColorScheme } = useColorSchemeNative();
  const [isDark, setIsDark] = useState(colorScheme === "dark");
  const themeColor = isDark ? "hsl(0, 0%, 8%)" : "hsl(0, 0%, 100%)";

  useEffect(() => {
    setIsDark(colorScheme === "dark");
  }, [colorScheme]);

  return { colorScheme, isDark, setColorScheme, themeColor };
};
