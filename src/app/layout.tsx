import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ताजमहलचे सत्य - विष्णुदासची कहाणी",
  description:
    "ताजमहलच्या मागील सत्याचा शोध घेणाऱ्या विष्णुदासची काल्पनिक कथा. इतिहास, न्यायालयीन लढाई आणि सत्याच्या शोधाचा प्रवास.",
  openGraph: {
    title: "ताजमहलचे सत्य - विष्णुदासची कहाणी",
    description:
      "ताजमहलच्या मागील सत्याचा शोध घेणाऱ्या विष्णुदासची काल्पनिक कथा.",
    url: "https://agentic-0f39afa5.vercel.app",
    siteName: "ताजमहलचे सत्य",
    locale: "mr_IN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "ताजमहलचे सत्य - विष्णुदासची कहाणी",
    description:
      "ताजमहलच्या मागील सत्याचा शोध घेणाऱ्या विष्णुदासची काल्पनिक कथा."
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="mr">
      <body>{children}</body>
    </html>
  );
}
