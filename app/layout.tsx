import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Jagatheesh Janardhanan | SHRADYASH', description: 'Technology transformation, digital engineering, cloud architecture and applied AI.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html> }
