export default function AboutPage() {
    return (
        <main className="container mx-auto px-4 py-16 max-w-4xl">
            <div className="space-y-12">
                <section className="text-center space-y-6">
                    <h1 className="text-4xl lg:text-5xl font-serif font-bold">Our Story</h1>
                    <p className="text-xl text-muted-foreground leading-relaxed">
                        Helping brides find "The One" without the stress of endless appointments.
                    </p>
                </section>

                <section className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="aspect-square bg-secondary/30 rounded-2xl overflow-hidden relative">
                        <img
                            src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=1000&auto=format&fit=crop"
                            alt="Wedding dress detail"
                            className="object-cover w-full h-full"
                        />
                    </div>
                    <div className="space-y-6">
                        <h2 className="text-3xl font-serif font-semibold">The Future of Bridal Shopping</h2>
                        <p className="text-muted-foreground">
                            We believe every bride deserves to feel confident in her choice. Traditional bridal shopping often involves guessing how a dress might look on your body type.
                        </p>
                        <p className="text-muted-foreground">
                            The One Wedding combines high-fashion curation with cutting-edge Artificial Intelligence. Our technology adapts lighting, fabric physics, and body proportions to give you a realistic preview of your dream dress, before you even step into a boutique.
                        </p>
                    </div>
                </section>

                <section className="bg-primary/5 rounded-2xl p-8 md:p-12 text-center space-y-6">
                    <h2 className="text-3xl font-serif font-semibold">Our Commitment</h2>
                    <div className="grid sm:grid-cols-3 gap-8 pt-4">
                        <div>
                            <h3 className="font-semibold text-lg mb-2">Privacy First</h3>
                            <p className="text-sm text-muted-foreground">Your photos are processed securely and deleted automatically.</p>
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg mb-2">Quality First</h3>
                            <p className="text-sm text-muted-foreground">We partner with top designers to bring you authentic collections.</p>
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg mb-2">Innovation First</h3>
                            <p className="text-sm text-muted-foreground">Constantly evolving our AI to provide the most realistic fitting room experience.</p>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    )
}
