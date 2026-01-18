"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Sparkles, Upload, Loader2, Check } from "lucide-react"
import Link from "next/link"
import { Dress } from "@prisma/client"

interface DressDetailClientProps {
    dress: Dress
}

export default function DressDetailClient({ dress }: DressDetailClientProps) {
    // State for the AI Try-On Flow
    const [isUploading, setIsUploading] = useState(false)
    const [userImage, setUserImage] = useState<string | null>(null)
    const [generatedImage, setGeneratedImage] = useState<string | null>(null)
    const [showOriginal, setShowOriginal] = useState(false)

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        // Limit purely for client-side visual demo
        setIsUploading(true)

        // Simulate upload delay
        setTimeout(() => {
            const objectUrl = URL.createObjectURL(file)
            setUserImage(objectUrl)
            setIsUploading(false)
        }, 1500)
    }

    const handleGenerate = () => {
        // Simulate AI Generation
        setIsUploading(true)
        setTimeout(() => {
            // In a real app, this would be the response from the API
            // For now, we just show the dress image again but imagine it's changed :) 
            // Or we can toggle a state to show a "Result" overlay.
            setGeneratedImage(dress.image)
            setIsUploading(false)
        }, 3000)
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <Link href="/dresses" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Collection
            </Link>

            <div className="grid lg:grid-cols-2 gap-12">
                {/* Left Column: Images */}
                <div className="space-y-6">
                    <div className="aspect-[3/4] overflow-hidden rounded-xl bg-gray-100 relative shadow-md">
                        {generatedImage ? (
                            <div className="relative w-full h-full animate-in fade-in duration-700">
                                <img
                                    src={showOriginal ? dress.image : generatedImage}
                                    alt="AI Result"
                                    className="object-cover w-full h-full"
                                />
                                <div className="absolute top-4 left-4">
                                    <Badge variant="secondary" className="flex gap-1 items-center px-3 py-1 shadow-sm backdrop-blur-md bg-white/80">
                                        <Sparkles className="w-3 h-3 text-yellow-500" />
                                        {showOriginal ? "Original Dress" : "AI Simulation"}
                                    </Badge>
                                </div>
                                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                                    <Button
                                        size="sm"
                                        variant={!showOriginal ? "default" : "secondary"}
                                        onClick={() => setShowOriginal(false)}
                                        className="shadow-lg"
                                    >
                                        Your Look
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant={showOriginal ? "default" : "secondary"}
                                        onClick={() => setShowOriginal(true)}
                                        className="shadow-lg"
                                    >
                                        Original
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <img src={dress.image} alt={dress.name} className="object-cover w-full h-full" />
                        )}

                        {/* Conversion Visual (Mock) */}
                        {isUploading && !generatedImage && userImage && (
                            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center flex-col text-white z-10">
                                <Loader2 className="w-10 h-10 animate-spin mb-4 text-primary" />
                                <p className="font-serif text-lg">Synthesizing your look...</p>
                                <p className="text-sm opacity-80 mt-2">Adjusting lighting and skin tones</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column: Details & Action */}
                <div className="flex flex-col justify-center space-y-8">
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <Badge variant="outline">{dress.style}</Badge>
                            <span className="text-xl font-medium">${dress.price}</span>
                        </div>
                        <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">{dress.name}</h1>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            {dress.description}
                        </p>
                    </div>

                    <div className="border-t border-b py-8 space-y-6">
                        <h3 className="text-xl font-serif font-semibold flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-primary" />
                            Virtual Try-On
                        </h3>

                        {!userImage ? (
                            <div className="rounded-lg border-2 border-dashed border-gray-300 hover:border-primary/50 transition-colors p-8 text-center bg-gray-50/50">
                                <div className="mx-auto w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                                    <Upload className="w-6 h-6 text-gray-500" />
                                </div>
                                <p className="font-medium mb-1">Upload your photo</p>
                                <p className="text-sm text-muted-foreground mb-4">Full body or half body shots work best</p>
                                <Input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    id="try-on-upload"
                                    onChange={handleFileUpload}
                                />
                                <Button
                                    disabled={isUploading}
                                    onClick={() => document.getElementById('try-on-upload')?.click()}
                                    variant="secondary"
                                >
                                    {isUploading ? <Loader2 className="animate-spin w-4 h-4 mr-2" /> : null}
                                    Select Photo
                                </Button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 p-4 border rounded-lg bg-card">
                                    <div className="w-16 h-16 rounded overflow-hidden bg-gray-100 flex-shrink-0">
                                        <img src={userImage} className="w-full h-full object-cover" alt="User upload" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium text-sm">Your Photo</p>
                                        <p className="text-xs text-green-600 flex items-center mt-1">
                                            <Check className="w-3 h-3 mr-1" />
                                            Ready for synthesis
                                        </p>
                                    </div>
                                    <Button variant="ghost" size="sm" onClick={() => { setUserImage(null); setGeneratedImage(null) }} className="text-muted-foreground">
                                        Change
                                    </Button>
                                </div>

                                <Button className="w-full h-12 text-lg" onClick={handleGenerate} disabled={isUploading || !!generatedImage}>
                                    {generatedImage ? "Regenerate Look" : "Generate My Look"}
                                    {!generatedImage && <Sparkles className="ml-2 w-4 h-4" />}
                                </Button>
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Button variant="outline" className="h-12 border-gray-300">
                            Book Appointment
                        </Button>
                        <Button className="h-12">
                            Inquire Price
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
