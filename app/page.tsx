import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Star } from "lucide-react"
import { getSiteContent } from "@/lib/site-content"

export const dynamic = 'force-dynamic'

export default async function Home() {
    const content = await getSiteContent()

    return (
        <main className="flex min-h-screen flex-col">
            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop"
                        alt="Bride in beautiful wedding dress"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                </div>

                {/* Content */}
                <div className="relative z-10 container px-4 text-center space-y-8">
                    <div className="inline-flex items-center rounded-full border border-white/30 bg-white/10 px-3 py-1 text-sm text-white backdrop-blur-md transition-colors hover:bg-white/20">
                        <Sparkles className="mr-2 h-3.5 w-3.5 text-yellow-200" />
                        <span className="text-shadow-sm">{content["home.heroBadge"]}</span>
                    </div>

                    <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight drop-shadow-lg">
                        {content["home.heroTitle"]}<br />
                        <span className="text-2xl md:text-4xl font-normal italic opacity-90 block mt-2">{content["home.heroSubtitle"]}</span>
                    </h1>

                    <p className="max-w-xl mx-auto text-lg md:text-xl text-gray-100 drop-shadow-md leading-relaxed">
                        {content["home.heroDescription"]}
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                        <Link href="/dresses">
                            <Button size="lg" className="h-14 px-8 text-lg bg-white text-black hover:bg-gray-100 border-none">
                                {content["home.heroPrimaryCta"]}
                            </Button>
                        </Link>
                        <Link href="/how-it-works">
                            <Button size="lg" variant="outline" className="h-14 px-8 text-lg text-white border-white hover:bg-white/20 hover:text-white bg-transparent backdrop-blur-sm">
                                {content["home.heroSecondaryCta"]}
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Value Props Section */}
            <section className="py-24 bg-background">
                <div className="container px-4">
                    <div className="grid md:grid-cols-3 gap-12 text-center">
                        <div className="space-y-4">
                            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto text-primary">
                                <Sparkles className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-serif font-semibold">{content["home.valueProp1Title"]}</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {content["home.valueProp1Body"]}
                            </p>
                        </div>
                        <div className="space-y-4">
                            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto text-primary">
                                <Star className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-serif font-semibold">{content["home.valueProp2Title"]}</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {content["home.valueProp2Body"]}
                            </p>
                        </div>
                        <div className="space-y-4">
                            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto text-primary">
                                <ArrowRight className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-serif font-semibold">{content["home.valueProp3Title"]}</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {content["home.valueProp3Body"]}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Preview (Call to Action) */}
            <section className="py-24 bg-zinc-900 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px]" />
                <div className="container px-4 relative z-10 flex flex-col md:flex-row items-center gap-16">
                    <div className="flex-1 space-y-6 text-center md:text-left">
                        <h2 className="text-4xl md:text-5xl font-serif font-bold">{content["home.ctaTitle"]}</h2>
                        <p className="text-zinc-400 text-lg max-w-md mx-auto md:mx-0">
                            {content["home.ctaBody"]}
                        </p>
                        <Link href="/dresses">
                            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                                {content["home.ctaButton"]} <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                        </Link>
                    </div>
                    <div className="flex-1 relative">
                        <div className="grid grid-cols-2 gap-4">
                            <img src="https://images.unsplash.com/photo-1594552072238-b8a33785b261?q=80&w=600&auto=format&fit=crop" className="rounded-lg shadow-2xl translate-y-8" alt="Wedding dress preview 1" />
                            <img src="https://images.unsplash.com/photo-1512413914633-b5043f4041ea?q=80&w=600&auto=format&fit=crop" className="rounded-lg shadow-2xl" alt="Wedding dress preview 2" />
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}
