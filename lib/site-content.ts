import { prisma } from "@/lib/prisma"
import { siteContentDefaults, siteContentKeys } from "@/lib/site-content-config"

export async function getSiteContent() {
    const entries = await prisma.siteContent.findMany({
        where: {
            key: { in: siteContentKeys }
        }
    })

    const content = { ...siteContentDefaults }
    for (const entry of entries) {
        content[entry.key] = entry.value
    }

    return content
}
