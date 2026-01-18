"use client"

import { useState } from "react"
import axios from "axios"
import { toast } from "react-hot-toast"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { siteContentSections } from "@/lib/site-content-config"

interface SiteContentManagerProps {
    initialContent: Record<string, string>
}

export default function SiteContentManager({ initialContent }: SiteContentManagerProps) {
    const [content, setContent] = useState<Record<string, string>>(initialContent)
    const [saving, setSaving] = useState(false)

    const handleChange = (key: string, value: string) => {
        setContent((prev) => ({ ...prev, [key]: value }))
    }

    const handleSave = async () => {
        setSaving(true)
        const toastId = toast.loading("Saving content...")
        try {
            await axios.put("/api/content", { items: content })
            toast.success("Content updated", { id: toastId })
        } catch (error) {
            console.error(error)
            toast.error("Failed to update content", { id: toastId })
        } finally {
            setSaving(false)
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-serif">Website Copy</h2>
                <Button onClick={handleSave} disabled={saving}>
                    {saving ? "Saving..." : "Save Changes"}
                </Button>
            </div>

            {siteContentSections.map((section) => (
                <Card key={section.title} className="border-muted/60">
                    <CardHeader>
                        <CardTitle className="text-lg font-semibold">{section.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {section.fields.map((field) => (
                            <div key={field.key} className="space-y-2">
                                <label className="text-sm font-medium">{field.label}</label>
                                {field.multiline ? (
                                    <textarea
                                        className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                        value={content[field.key] || ""}
                                        onChange={(e) => handleChange(field.key, e.target.value)}
                                    />
                                ) : (
                                    <Input
                                        value={content[field.key] || ""}
                                        onChange={(e) => handleChange(field.key, e.target.value)}
                                    />
                                )}
                            </div>
                        ))}
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}
