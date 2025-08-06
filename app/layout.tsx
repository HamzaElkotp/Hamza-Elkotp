import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Hamza Elkotp - Full Stack Developer',
  description: 'Full Stack Developer specializing in React, Next.js, Node.js, and modern web technologies. Building scalable and user-friendly applications.',
  keywords: ['Full Stack Developer', 'React', 'Next.js', 'Node.js', 'TypeScript', 'Web Development'],
  authors: [{ name: 'Hamza Elkotp' }],
  creator: 'Hamza Elkotp',
  openGraph: {
    title: 'Hamza Elkotp - Full Stack Developer',
    description: 'Full Stack Developer specializing in React, Next.js, Node.js, and modern web technologies.',
    url: 'https://hamza-elkotp.vercel.app',
    siteName: 'Hamza Elkotp Portfolio',
    type: 'website',
    images: [
      {
        url: '/profileBanner.jpg',
        width: 600,
        height: 600,
        alt: 'Hamza Elkotp Profile Photo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hamza Elkotp - Full Stack Developer',
    description: 'Full Stack Developer specializing in React, Next.js, Node.js, and modern web technologies.',
    images: ['/profileBanner.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  
                  if (theme === 'dark' || (!theme && prefersDark)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
} 