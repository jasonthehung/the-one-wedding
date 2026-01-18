import { Upload, Sparkles, Download, Camera } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

export default function HowItWorksPage() {
    const steps = [
        {
            icon: <Camera className="w-10 h-10 text-primary" />,
            title: "1. Upload Your Photo",
            description: "Take a photo of yourself standing straight with good lighting. Full body shots work best for the most realistic results."
        },
        {
            icon: <Sparkles className="w-10 h-10 text-primary" />,
            title: "2. Choose a Dress",
            description: "Browse our curated collection of designer gowns. Select the one that catches your eye to enter the fitting room."
        },
        {
            icon: <Upload className="w-10 h-10 text-primary" />,
            title: "3. AI Synthesis",
            description: "Our advanced AI engine analyzes your pose and lighting to seamlessly blend the dress onto your photo in seconds."
        },
        {
            icon: <Download className="w-10 h-10 text-primary" />,
            title: "4. Save & Compare",
            description: "Download your favorite looks to share with friends or bridesmaid. Compare different styles side-by-side."
        }
    ]

    return (
        <main className="container mx-auto px-4 py-16">
            <div className="text-center mb-16 space-y-4">
                <h1 className="text-4xl font-serif font-bold">How It Works</h1>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                    Experience the magic of virtual fitting in four simple steps. No appointment needed.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {steps.map((step, index) => (
                    <Card key={index} className="text-center hover:shadow-lg transition-shadow border-none bg-secondary/30">
                        <CardHeader className="flex flex-col items-center pt-8 pb-4">
                            <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                                {step.icon}
                            </div>
                            <CardTitle className="font-serif text-xl">{step.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">
                                {step.description}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="mt-20 bg-primary/5 rounded-2xl p-12 text-center">
                <h2 className="text-3xl font-serif font-bold mb-6">Ready to find your dream dress?</h2>
                <a
                    href="/dresses"
                    className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                    Start Trying On Now
                </a>
            </div>
        </main>
    )
}
