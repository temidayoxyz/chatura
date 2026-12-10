import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chatura — every customer conversation, in one calm inbox",
  description:
    "Chatura is a free, open-source customer engagement suite: website chat, email, WhatsApp and Telegram threaded into one shared inbox. Deploy it free on any serverless host.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
