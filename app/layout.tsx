import type { Metadata } from "next";
import "./globals.css";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: { default: "SourceSimple | The Autonomous Procurement Platform", template: "%s | SourceSimple" },
  description: "SourceSimple brings intake, sourcing, suppliers, contracts, risk and invoice matching into one workspace, run by AI agents inside your policies.",
  icons: { icon: "/icon.png" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
