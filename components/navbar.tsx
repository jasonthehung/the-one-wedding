import Link from "next/link"
import { Button } from "./ui/button"

export function Navbar() {
    return (
        <nav className="border-b sticky top-0 bg-background/80 backdrop-blur-md z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="font-serif text-2xl font-semibold tracking-tight">
                    The One Wedding
                </Link>

                <div className="hidden md:flex items-center space-x-6">
                    <Link href="/dresses" className="text-sm font-medium transition-colors hover:text-primary">
                        Collection
                    </Link>
                    <Link href="/how-it-works" className="text-sm font-medium transition-colors hover:text-primary">
                        How It Works
                    </Link>
                    <Link href="/about" className="text-sm font-medium transition-colors hover:text-primary">
                        Our Story
                    </Link>
                    <Link href="/contact" className="text-sm font-medium transition-colors hover:text-primary">
                        Contact
                    </Link>
                </div>

                <div className="flex items-center space-x-4">
                    <Link href="/admin">
                        <Button variant="ghost" size="sm">
                            Admin
                        </Button>
                    </Link>
                    <Link href="/dresses">
                        <Button size="sm">
                            Try On Now
                        </Button>
                    </Link>
                </div>
            </div>
        </nav>
    )
}
