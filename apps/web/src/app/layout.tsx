import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import ToastContainer from '@/components/ToastContainer';
import ThemeToggle from '@/components/ThemeToggle';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'Agentic LMS',
  description: 'AI-powered Learning Management System',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if (localStorage.getItem('agentic-lms-theme') === 'light') document.documentElement.className = 'light';`,
          }}
        />
      </head>
      <body className={`${inter.variable} ${jetbrains.variable} font-sans`}>
        {children}
        <ToastContainer />
        <ThemeToggle />
      </body>
    </html>
  );
}
