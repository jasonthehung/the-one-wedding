import { prisma } from "@/lib/prisma"
import DressDetailClient from "@/components/dress-detail-client"
import { notFound } from "next/navigation"

export const dynamic = 'force-dynamic'

interface PageProps {
    params: { id: string }
}

export default async function DressDetailPage({ params }: PageProps) {
    const dress = await prisma.dress.findUnique({
        where: { id: params.id }
    })

    if (!dress) {
        notFound()
    }

    return <DressDetailClient dress={dress} />
}
