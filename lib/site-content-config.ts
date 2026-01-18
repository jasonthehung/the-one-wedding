export const siteContentDefaults: Record<string, string> = {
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

export const siteContentSections = [
    {
        title: "Home Hero",
        fields: [
            { key: "home.heroBadge", label: "Hero badge", multiline: false },
            { key: "home.heroTitle", label: "Hero title", multiline: false },
            { key: "home.heroSubtitle", label: "Hero subtitle", multiline: false },
            { key: "home.heroDescription", label: "Hero description", multiline: true },
            { key: "home.heroPrimaryCta", label: "Primary CTA label", multiline: false },
            { key: "home.heroSecondaryCta", label: "Secondary CTA label", multiline: false }
        ]
    },
    {
        title: "Home Value Props",
        fields: [
            { key: "home.valueProp1Title", label: "Value prop 1 title", multiline: false },
            { key: "home.valueProp1Body", label: "Value prop 1 body", multiline: true },
            { key: "home.valueProp2Title", label: "Value prop 2 title", multiline: false },
            { key: "home.valueProp2Body", label: "Value prop 2 body", multiline: true },
            { key: "home.valueProp3Title", label: "Value prop 3 title", multiline: false },
            { key: "home.valueProp3Body", label: "Value prop 3 body", multiline: true }
        ]
    },
    {
        title: "Home CTA",
        fields: [
            { key: "home.ctaTitle", label: "CTA title", multiline: false },
            { key: "home.ctaBody", label: "CTA body", multiline: true },
            { key: "home.ctaButton", label: "CTA button label", multiline: false }
        ]
    }
]

export const siteContentKeys = Object.keys(siteContentDefaults)
