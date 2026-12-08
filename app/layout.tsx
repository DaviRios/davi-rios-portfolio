import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Davi Rios — Full Stack Software Engineer",
  description:
    "Portfólio de Davi Rios: produtos full stack, APIs, React, Node.js, Java, PostgreSQL, AWS e infraestrutura como código.",
  openGraph: {
    title: "Davi Rios — Full Stack Software Engineer",
    description: "Produtos digitais da interface à infraestrutura.",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

const motionBootstrap = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("motion");setTimeout(function(){document.documentElement.classList.add("motion-ready")},4000)}}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {/* Marca o documento antes da pintura para que textos animados não pisquem. */}
        <script dangerouslySetInnerHTML={{ __html: motionBootstrap }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
