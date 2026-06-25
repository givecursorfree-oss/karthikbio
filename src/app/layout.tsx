import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Playfair_Display, Alex_Brush } from 'next/font/google';
import { getMessages, getLocale } from 'next-intl/server';
import { ThemeProvider, I18nProvider, SmoothScrollProvider, MotionConfigProvider, MediaProtection } from '@/providers';

import '@/styles/globals.css';

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
    subsets: ['latin'],
    variable: '--font-jetbrains',
    display: 'swap',
});

const playfair = Playfair_Display({
    subsets: ['latin'],
    variable: '--font-playfair',
    display: 'swap',
});

const signature = Alex_Brush({
    weight: '400',
    subsets: ['latin'],
    variable: '--font-signature',
    display: 'swap',
});

export const metadata: Metadata = {
    title: {
        default: 'Karthik M | Full Stack Developer & Cybersecurity',
        template: '%s | Karthik M',
    },
    description: 'Full Stack Developer portfolio showcasing AI, IoT, cybersecurity, and emerging Blockchain/Web3 projects.',
    keywords: ['developer', 'portfolio', 'cybersecurity', 'AI', 'full stack', 'react', 'ethical hacking'],
    authors: [{ name: 'Karthik M' }],
    creator: 'Karthik M',
    metadataBase: new URL('https://karthik-m123.github.io/Portfolio'),
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://karthik-m123.github.io/Portfolio',
        title: 'Karthik M | Full Stack Developer & Cybersecurity',
        description: 'Building secure AI systems at the intersection of Artificial Intelligence and Cybersecurity.',
        siteName: 'Karthik M Portfolio',
        images: [{ url: '/karthik_dark.png', width: 456, height: 547, alt: 'Karthik M logo' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Karthik M | Full Stack Developer & Cybersecurity',
        description: 'Building secure AI systems at the intersection of Artificial Intelligence and Cybersecurity.',
        creator: '@karthik-m123',
    },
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
    icons: {
        icon: [
            { url: '/favicon-light-32x32.png', sizes: '32x32', type: 'image/png', media: '(prefers-color-scheme: light)' },
            { url: '/favicon-dark-32x32.png', sizes: '32x32', type: 'image/png', media: '(prefers-color-scheme: dark)' },
            { url: '/favicon-dark-32x32.png', sizes: '32x32', type: 'image/png' },
        ],
        apple: [
            { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
        ],
        shortcut: '/favicon-dark-32x32.png',
    },
};

export const viewport: Viewport = {
    themeColor: [
        { media: '(prefers-color-scheme: light)', color: '#ffffff' },
        { media: '(prefers-color-scheme: dark)', color: '#0a0a0f' },
    ],
    width: 'device-width',
    initialScale: 1,
    minimumScale: 1,
};

import { ThemeAwareClickSpark } from '@/components/ui/ThemeAwareClickSpark';
import { ConditionalNavigation } from '@/components/layout/ConditionalNavigation';

export default async function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const locale = await getLocale();
    const messages = await getMessages();

    return (
        <html lang={locale} suppressHydrationWarning>
            <body className={`${inter.variable} ${jetbrainsMono.variable} ${playfair.variable} ${signature.variable} font-sans relative`}>
                <MediaProtection />
                <ThemeProvider>
                    <MotionConfigProvider>
                    <I18nProvider locale={locale} messages={messages}>
                        <SmoothScrollProvider>
                            <ThemeAwareClickSpark>
                                <ConditionalNavigation>
                                    {children}
                                </ConditionalNavigation>
                            </ThemeAwareClickSpark>
                        </SmoothScrollProvider>
                    </I18nProvider>
                    </MotionConfigProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
