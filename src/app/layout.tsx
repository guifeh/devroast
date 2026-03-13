import Link from "next/link";
import "./globals.css";

function Navbar() {
  return (
    <nav className="flex items-center justify-between h-14 px-10 border-b border-border-primary bg-bg-page">
      <Link href="/" className="flex items-center gap-2">
        <span className="text-xl font-bold font-mono text-accent-green">&gt;</span>
        <span className="text-lg font-mono text-text-primary">devroast</span>
      </Link>
      <Link href="/leaderboard" className="font-mono text-sm text-text-secondary hover:text-text-primary">
        leaderboard
      </Link>
    </nav>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
