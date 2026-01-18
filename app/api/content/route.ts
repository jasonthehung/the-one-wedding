import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions, isAdminSession } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { siteContentKeys, siteContentDefaults } from "@/lib/site-content-config"

export async function GET() {
    const session = await getServerSession(authOptions)
    if (!session || !isAdminSession(session)) {
        return new NextResponse("Unauthorized", { status: 401 })
    }

    const entries = await prisma.siteContent.findMany({
        where: { key: { in: siteContentKeys } }
    })

    const content = { ...siteContentDefaults }
    for (const entry of entries) {
        content[entry.key] = entry.value
    }

    return NextResponse.json(content)
}

export async function PUT(req: Request) {
    const session = await getServerSession(authOptions)
    if (!session || !isAdminSession(session)) {
        return new NextResponse("Unauthorized", { status: 401 })
    }

    try {
        const body = await req.json()
        const items: Record<string, string> = body.items || {}

        const updates = Object.entries(items)
            .filter(([key]) => siteContentKeys.includes(key))
            .map(([key, value]) =>
                prisma.siteContent.upsert({
                    where: { key },
                    update: { value },
                    create: { key, value }
                })
            )

        if (updates.length > 0) {
            await prisma.$transaction(updates)
        }

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error("Content update error:", error)
        return new NextResponse("Internal Server Error", { status: 500 })
    }
}
