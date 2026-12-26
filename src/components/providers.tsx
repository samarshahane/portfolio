"use client";

import { ThemeProvider } from "next-themes";
import MotionPreferences from "@/components/motion-preferences";
import Preloader from "@/components/preloader";
import SmoothScroll from "@/components/smooth-scroll";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
    >
      <MotionPreferences>
        <Preloader>
          <SmoothScroll>{children}</SmoothScroll>
        </Preloader>
      </MotionPreferences>
    </ThemeProvider>
  );
}
