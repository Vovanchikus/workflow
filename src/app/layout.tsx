import "@/styles/variables.scss";
import { gilroyFont } from "@/shared/fonts/fonts";

// Adapted RootLayout for client rendering in Vite.
// Global styles are imported in `src/main.tsx` (to ensure single entry).
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${gilroyFont.variable} container box`}>{children}</div>
  );
}
