import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { cn } from '@/lib/utils'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import AppToaster from '@/components/toaster'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' })

export const metadata: Metadata = {
    title: 'The One Wedding | AI Dress Try-On',
    description: 'Experience your dream wedding dress instantly with our AI try-on technology.',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body className={cn(
                "min-h-screen bg-background font-sans antialiased flex flex-col",
                inter.variable,
                playfair.variable
            )}>
                <Navbar />
                <div className="flex-1">
                    {children}
                </div>
                <Footer />
                <AppToaster />
            </body>
        </html>
    )
}
