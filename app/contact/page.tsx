import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function ContactPage() {
    return (
        <main className="container mx-auto px-4 py-16">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
                <div className="space-y-6">
                    <h1 className="text-4xl font-serif font-bold">Contact Us</h1>
                    <p className="text-muted-foreground text-lg">
                        Have questions about a gown, a fitting, or partnering with The One Wedding? Reach out and our team will respond within one business day.
                    </p>
                    <div className="space-y-3 text-sm text-muted-foreground">
                        <p><span className="font-medium text-foreground">Email:</span> hello@theonewedding.com</p>
                        <p><span className="font-medium text-foreground">Phone:</span> +1 (212) 555-0193</p>
                        <p><span className="font-medium text-foreground">Studio:</span> 214 Madison Ave, New York, NY</p>
                    </div>
                    <div className="rounded-2xl bg-secondary/30 p-6">
                        <h2 className="text-xl font-serif font-semibold mb-2">Showroom Hours</h2>
                        <p className="text-sm text-muted-foreground">Mon-Fri: 10:00am-6:00pm</p>
                        <p className="text-sm text-muted-foreground">Sat: 11:00am-4:00pm</p>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border p-8 space-y-6">
                    <div>
                        <h2 className="text-2xl font-serif font-semibold">Send a Message</h2>
                        <p className="text-sm text-muted-foreground mt-1">We can help with sizing, styling, and custom orders.</p>
                    </div>
                    <form className="space-y-4">
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">First name</label>
                                <Input placeholder="Ava" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Last name</label>
                                <Input placeholder="Martinez" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Email</label>
                            <Input type="email" placeholder="ava@email.com" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Message</label>
                            <textarea
                                className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                placeholder="Tell us about your wedding date, preferred styles, or any questions."
                            />
                        </div>
                        <Button type="button" className="w-full h-12 text-base">Send Inquiry</Button>
                        <p className="text-xs text-muted-foreground text-center">
                            For immediate assistance, email <span className="font-medium text-foreground">hello@theonewedding.com</span>.
                        </p>
                    </form>
                </div>
            </div>
        </main>
    )
}
