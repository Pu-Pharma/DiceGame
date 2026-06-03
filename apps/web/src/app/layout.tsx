import type { Metadata } from "next";
import { FluentProvider, webLightTheme } from "@fluentui/react-components";

export const metadata: Metadata = {
  title: "WorldOfAISchool - AI-Powered Learning Platform",
  description: "One-click generation of complete educational ecosystems from a roadmap URL or topic prompt.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <FluentProvider theme={webLightTheme}>
          {children}
        </FluentProvider>
      </body>
    </html>
  );
}
