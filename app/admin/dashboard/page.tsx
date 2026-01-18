import { getServerSession } from "next-auth"
import { authOptions, isAdminSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import DressManager from "@/components/admin/dress-manager"
import SiteContentManager from "@/components/admin/site-content-manager"
import { getSiteContent } from "@/lib/site-content"

export default async function Dashboard() {
    const session = await getServerSession(authOptions)
    if (!session || !isAdminSession(session)) {
        redirect('/admin')
    }

    const dresses = await prisma.dress.findMany({
        orderBy: { createdAt: 'desc' }
    })

    const siteContent = await getSiteContent()

    return (
        <div className="container mx-auto py-10 space-y-12">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-serif">Admin Dashboard</h1>
                <div className="text-sm">Welcome, {session.user?.email}</div>
            </div>
            <div className="space-y-6">
                <h2 className="text-2xl font-serif">Dress Inventory</h2>
                <DressManager initialDresses={dresses} />
            </div>
            <SiteContentManager initialContent={siteContent} />
        </div>
    )
}
