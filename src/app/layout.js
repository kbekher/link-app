import "./globals.css";

export const metadata = {
  title: "Ivan Inozemtsev Links in Bio",
  description: "Crafting visual identities and digital experiences.",
  keywords: "UX/UI design, Installations, Artworks, Ivan Inozemtsev, graphic design, art, illustration, ukrainian artist, artist, designer, artist and designer, colour, art, german artist, artist, designer, germany",

  openGraph: {
    title: "Ivan Inozemtsev Links in Bio",
    description: "Crafting visual identities and digital experiences.",
    url: "https://www.inozemtsevco.com/",
    type: "website",
    images: [
      {
        url: "./public/hero.png",
        width: 1200,
        height: 630,
        alt: "Ivan Inozemtsev UX/UI & Graphic Designer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ivan Inozemtsev Links in Bio",
    description: "Crafting visual identities and digital experiences.",
    images: ["./public/hero.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: {
      url: "/apple-touch-icon.png",
      sizes: "180x180",
    },
  },
  appleWebApp: {
    title: "Link in Bio",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className='antialiased'
      >
        {children}
      </body>
    </html>
  );
}
