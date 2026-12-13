import type { Metadata } from "next";
import "@neondatabase/auth-ui/css";
import "./globals.css";
import { inter } from "./fonts";
import { AuthProvider } from "@/components/auth-provider";
import { ThemeProvider } from "@/components/theme-provider";

const title = "Neon snapshots as database checkpoints";
const description =
  "Step through three versions of a contact book and restore its Postgres schema and data at each checkpoint with Neon snapshots.";
const image = {
  url: "/social.png",
  width: 1200,
  height: 630,
  alt: "A timeline of three contact book versions with the second checkpoint selected.",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://snapshots-as-checkpoints-demo.vercel.app"),
  title,
  description,
  openGraph: {
    type: "website",
    url: "/",
    title,
    description,
    images: [image],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
