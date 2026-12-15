import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Spelling Bee",
  description: "Crayon-themed spelling bee game with pictures, meanings and read-aloud audio.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
