import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'THE DOOR — Every door leads somewhere', description: 'Create a world of your own.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
