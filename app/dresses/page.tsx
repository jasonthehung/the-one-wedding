import Link from "next/link"
import { prisma } from "@/lib/prisma"
import { Card, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dress } from "@prisma/client"

export const dynamic = 'force-dynamic'

export default async function DressesPage() {
    const dresses = await prisma.dress.findMany({
        orderBy: { createdAt: 'desc' }
    })

    return (
        <main className="container mx-auto px-4 py-8">
            <div className="flex flex-col space-y-4 mb-10 text-center">
                <h1 className="text-4xl font-serif font-bold tracking-tight lg:text-5xl">
                    The Collection
                </h1>
                <p className="text-muted-foreground mx-auto max-w-[700px]">
                    Discover our curated selection of timeless gowns. From modern minimalist to royal elegance, find the dress that speaks to you.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {dresses.map((dress: Dress) => (
                    <Link key={dress.id} href={`/dresses/${dress.id}`} className="group">
                        <Card className="overflow-hidden border-none shadow-none bg-transparent transition-all hover:shadow-lg hover:bg-card">
                            <div className="aspect-[3/4] overflow-hidden rounded-t-lg relative">
                                <img
                                    src={dress.image}
                                    alt={dress.name}
                                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                                />
                                <Badge className="absolute top-4 right-4 bg-white/90 text-black hover:bg-white">
                                    ${dress.price}
                                </Badge>
                            </div>
                            <CardHeader className="p-4">
                                <CardTitle className="group-hover:text-primary transition-colors">{dress.name}</CardTitle>
                                <CardDescription>{dress.style}</CardDescription>
                            </CardHeader>
                            <CardFooter className="p-4 pt-0">
                                <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-colors">
                                    View Details & Try On
                                </Button>
                            </CardFooter>
                        </Card>
                    </Link>
                ))}
            </div>
        </main>
    )
}
