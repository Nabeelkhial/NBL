import "./globals.css";

export const metadata = {
  title: "$NBL · Nabeel Khayal",
  description:
    "Product lead behind a $1.9B peak chain, a $2.6M raise and the Gameotivity exit. Now building post-quantum security at Varzana.",
};

// Show the access-code gate once per browser session. Runs before paint, so no flash.
const gateScript = `try{if(sessionStorage.getItem('nbl-gate'))document.documentElement.classList.add('no-gate');sessionStorage.setItem('nbl-gate','1')}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: gateScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;600&family=Geist:wght@400;500;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
