const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

const SITE_CONTENT_DEFAULTS = {
    "home.heroBadge": "AI Virtual Try-On Available Now",
    "home.heroTitle": "Find The One",
    "home.heroSubtitle": "Before the big day",
    "home.heroDescription": "Experience your dream dress instantly. Upload your photo and let our AI technology visualize the perfect fit.",
    "home.heroPrimaryCta": "Browse Collection",
    "home.heroSecondaryCta": "How It Works",
    "home.valueProp1Title": "AI Powered Fitting",
    "home.valueProp1Body": "Visualise yourself in any dress with our state-of-the-art Generative AI ensuring realistic fabric drape and lighting.",
    "home.valueProp2Title": "Curated Designers",
    "home.valueProp2Body": "Access a premium selection of gowns from the world's most sought-after bridal designers.",
    "home.valueProp3Title": "Instant Confidence",
    "home.valueProp3Body": "Eliminate the \"what if\" by seeing exactly how a style complements your unique features before you buy.",
    "home.ctaTitle": "Ready to see yourself in \"The One\"?",
    "home.ctaBody": "Join thousands of brides who found their perfect match using our virtual fitting room.",
    "home.ctaButton": "Try On Now"
}

const DRESSES_DATA = [
    {
        name: "The Celestial",
        description: "A dreamy tulle ballgown with scattered pearl details and a soft sweetheart neckline. Perfect for fairytale weddings.",
        price: 3200,
        style: "Ballgown",
        image: "https://images.unsplash.com/photo-1594552072238-b8a33785b261?q=80&w=1000&auto=format&fit=crop",
        sku: "CLS-2024-001"
    },
    {
        name: "Modern Minimalist",
        description: "Sleek satin mermaid silhouette with architectural bowing at the back. For the contemporary bride.",
        price: 2400,
        style: "Modern",
        image: "https://images.unsplash.com/photo-1512413914633-b5043f4041ea?q=80&w=1000&auto=format&fit=crop",
        sku: "MDN-2024-088"
    },
    {
        name: "Bohemian Rhapsody",
        description: "Hand-crocheted lace overlay with bell sleeves and a deep V-neck. Effortlessly chic for outdoor venues.",
        price: 1800,
        style: "Boho",
        image: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?q=80&w=1000&auto=format&fit=crop",
        sku: "BOH-2024-112"
    },
    {
        name: "Royal Elegance",
        description: "Long-sleeved Chantilly lace gown with a cathedral length train and button details down the back.",
        price: 4500,
        style: "Classic",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1000&auto=format&fit=crop",
        sku: "CLS-2024-004"
    },
]

async function main() {
    console.log('Seeding dresses...')
    for (const dress of DRESSES_DATA) {
        const existing = await prisma.dress.findFirst({
            where: { sku: dress.sku }
        })
        if (!existing) {
            await prisma.dress.create({ data: dress })
        }
    }

    console.log('Seeding site content...')
    for (const [key, value] of Object.entries(SITE_CONTENT_DEFAULTS)) {
        await prisma.siteContent.upsert({
            where: { key },
            update: { value },
            create: { key, value }
        })
    }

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
