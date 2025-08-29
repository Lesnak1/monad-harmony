import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { SmoothScrollProvider } from '@/components/providers/smooth-scroll-provider';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter'
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-grotesk'
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono'
});

export const metadata: Metadata = {
  title: {
    default: 'Monad Harmony | Proof of Life',
    template: '%s | Monad Harmony'
  },
  description: 'The world\'s first blockchain-integrated smartwatch. Transform your life into digital value through Proof-of-Parallel-Life protocol on Monad Network.',
  keywords: [
    'Monad',
    'blockchain',
    'smartwatch',
    'Web3',
    'wearable',
    'DeFi',
    'proof of life',
    'cryptocurrency',
    'NFT',
    'digital assets'
  ],
  authors: [
    {
      name: 'Monad Harmony Team'
    }
  ],
  creator: 'Monad Harmony',
  publisher: 'Monad Network',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://harmony.monad.xyz',
    siteName: 'Monad Harmony',
    title: 'Monad Harmony - Proof of Life',
    description: 'The world\'s first blockchain-integrated smartwatch. Sync with the parallel future.',
    images: [
      {
        url: '/og/harmony-og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Monad Harmony - The Future of Blockchain Wearables'
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Monad Harmony - Proof of Life',
    description: 'The world\'s first blockchain-integrated smartwatch. Sync with the parallel future.',
    images: ['/og/harmony-twitter-card.jpg'],
    creator: '@monad_xyz'
  },
  icons: {
    icon: [
      {
        url: '/favicon.ico',
        sizes: 'any'
      },
      {
        url: '/icons/icon-16x16.png',
        sizes: '16x16',
        type: 'image/png'
      },
      {
        url: '/icons/icon-32x32.png',
        sizes: '32x32',
        type: 'image/png'
      }
    ],
    apple: [
      {
        url: '/icons/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png'
      }
    ]
  },
  manifest: '/manifest.json',
  metadataBase: new URL('https://harmony.monad.xyz'),
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/en-US',
      'es-ES': '/es-ES',
      'fr-FR': '/fr-FR',
      'de-DE': '/de-DE',
      'ja-JP': '/ja-JP',
      'ko-KR': '/ko-KR',
      'zh-CN': '/zh-CN'
    }
  },
  category: 'technology',
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code'
  }
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' }
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover'
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html 
      lang="en" 
      className={cn(
        inter.variable,
        spaceGrotesk.variable,
        jetbrainsMono.variable,
        'scroll-smooth'
      )}
      suppressHydrationWarning
    >
      <head>
        {/* Preload critical fonts */}
        <link
          rel="preload"
          href="/fonts/space-grotesk-variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/inter-variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        
        {/* Analytics */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-HARMONY');
            `,
          }}
        />
        
        {/* Performance monitoring */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.addEventListener('load', function() {
                const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
                if (loadTime > 0) {
                  gtag('event', 'page_load_time', {
                    'value': loadTime,
                    'custom_parameter': 'load_time_ms'
                  });
                }
              });
            `,
          }}
        />
      </head>
      <body 
        className={cn(
          'min-h-screen bg-void-950 font-sans text-white antialiased',
          'selection:bg-primary-500/20 selection:text-primary-300'
        )}
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-HARMONY"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <SmoothScrollProvider>
            {/* Main content */}
            <div className="relative min-h-screen">
              {/* Background effects */}
              <div className="fixed inset-0 -z-10">
                {/* Aurora background */}
                <div className="absolute inset-0 bg-gradient-to-br from-void-950 via-harmony-cosmic/20 to-void-950" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-900/20 via-transparent to-transparent" />
                
                {/* Animated mesh gradient */}
                <div className="absolute inset-0 opacity-30">
                  <div className="absolute inset-0 bg-mesh-gradient animate-aurora blur-3xl" />
                </div>
                
                {/* Noise texture */}
                <div 
                  className="absolute inset-0 opacity-20 mix-blend-soft-light"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                  }}
                />
              </div>

              {children}
            </div>
          </SmoothScrollProvider>
        </ThemeProvider>

        {/* Cursor follower */}
        <div id="cursor-follower" className="pointer-events-none fixed -top-2 -left-2 z-50 h-4 w-4 rounded-full bg-primary-500/50 opacity-0 transition-opacity duration-300 ease-out" />
        
        {/* Global scripts */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Cursor follower
              document.addEventListener('mousemove', (e) => {
                const follower = document.getElementById('cursor-follower');
                if (follower) {
                  follower.style.transform = \`translate(\${e.clientX}px, \${e.clientY}px)\`;
                  follower.style.opacity = '1';
                }
              });
              
              document.addEventListener('mouseleave', () => {
                const follower = document.getElementById('cursor-follower');
                if (follower) {
                  follower.style.opacity = '0';
                }
              });
              
              // Performance optimization
              const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                  if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-up');
                  }
                });
              }, { threshold: 0.1 });
              
              document.addEventListener('DOMContentLoaded', () => {
                document.querySelectorAll('[data-animate]').forEach((el) => observer.observe(el));
              });
            `,
          }}
        />
      </body>
    </html>
  );
}