import { PrismaClient } from '@prisma/client'
import { DRESSES } from '../lib/data'
import bcrypt from 'bcryptjs'
import { siteContentDefaults } from '../lib/site-content-config'

const prisma = new PrismaClient()

async function main() {
    // Seed Dresses
    console.log('Seeding dresses...')
    for (const dress of DRESSES) {
        const existing = await prisma.dress.findFirst({
            where: { sku: dress.sku }
        })
        if (!existing) {
            await prisma.dress.create({
                data: {
                    name: dress.name,
                    description: dress.description,
                    price: dress.price,
                    style: dress.style,
                    image: dress.image,
                    sku: dress.sku,
                }
            })
        }
    }

    console.log('Seeding site content...')
    for (const [key, value] of Object.entries(siteContentDefaults)) {
        await prisma.siteContent.upsert({
            where: { key },
            update: { value },
            create: { key, value }
        })
    }

    // Seed Admin
    console.log('Seeding admin...')
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com'
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123'
    const existingAdmin = await prisma.user.findUnique({
        where: { email: adminEmail }
    })

    if (!existingAdmin) {
        const hashedPassword = await bcrypt.hash(adminPassword, 10)
        await prisma.user.create({
            data: {
                email: adminEmail,
                name: 'Admin User',
                password: hashedPassword,
                role: 'ADMIN'
            }
        })
        console.log(`Admin created: ${adminEmail}`)
    } else {
        console.log('Admin already exists')
    }
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
