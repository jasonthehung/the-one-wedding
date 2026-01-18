'use client'

import { useState } from 'react'
import { Dress } from '@prisma/client'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trash2, Edit, Plus, X } from 'lucide-react'
import { toast } from 'react-hot-toast'
import axios from 'axios'

interface DressManagerProps {
    initialDresses: Dress[]
}

export default function DressManager({ initialDresses }: DressManagerProps) {
    const [dresses, setDresses] = useState<Dress[]>(initialDresses)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingDress, setEditingDress] = useState<Dress | null>(null)
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        style: 'Modern',
        image: '',
        sku: ''
    })
    const [loading, setLoading] = useState(false)

    const openAddModal = () => {
        setEditingDress(null)
        setFormData({
            name: '',
            description: '',
            price: '',
            style: 'Modern',
            image: '',
            sku: ''
        })
        setIsModalOpen(true)
    }

    const openEditModal = (dress: Dress) => {
        setEditingDress(dress)
        setFormData({
            name: dress.name,
            description: dress.description,
            price: dress.price.toString(),
            style: dress.style,
            image: dress.image,
            sku: dress.sku
        })
        setIsModalOpen(true)
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this dress?')) return

        try {
            await axios.delete(`/api/dresses?id=${id}`)
            setDresses(dresses.filter(d => d.id !== id))
            toast.success('Dress deleted')
        } catch (error) {
            toast.error('Failed to delete dress')
        }
    }

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        const uploadData = new FormData()
        uploadData.append('file', file)

        const toastId = toast.loading('Uploading...')
        try {
            const res = await axios.post('/api/upload', uploadData)
            setFormData(prev => ({ ...prev, image: res.data.url }))
            toast.success('Image uploaded', { id: toastId })
        } catch (e) {
            toast.error('Upload failed', { id: toastId })
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            if (editingDress) {
                // Update
                const res = await axios.put('/api/dresses', { ...formData, id: editingDress.id })
                setDresses(dresses.map(d => d.id === editingDress.id ? res.data : d))
                toast.success('Dress updated')
            } else {
                // Create
                const res = await axios.post('/api/dresses', formData)
                setDresses([res.data, ...dresses])
                toast.success('Dress created')
            }
            setIsModalOpen(false)
        } catch (error) {
            console.error(error)
            toast.error('Failed to save dress')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div>
            <div className="flex justify-end mb-4">
                <Button onClick={openAddModal}>
                    <Plus className="mr-2 h-4 w-4" /> Add Dress
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {dresses.map(dress => (
                    <Card key={dress.id} className="overflow-hidden">
                        <div className="aspect-[3/4] relative">
                            <img
                                src={dress.image}
                                alt={dress.name}
                                className="object-cover w-full h-full"
                                onError={(e) => {
                                    // Fallback for broken images
                                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x600?text=No+Image'
                                }}
                            />
                            <div className="absolute top-2 right-2 flex gap-2">
                                <Button size="icon" variant="secondary" onClick={() => openEditModal(dress)}>
                                    <Edit className="h-4 w-4" />
                                </Button>
                                <Button size="icon" variant="destructive" onClick={() => handleDelete(dress.id)}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                        <CardContent className="p-4">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="font-semibold text-lg">{dress.name}</h3>
                                    <p className="text-sm text-gray-500">{dress.sku}</p>
                                </div>
                                <Badge variant="outline">${dress.price}</Badge>
                            </div>
                            <p className="text-sm text-gray-600 line-clamp-2">{dress.description}</p>
                            <Badge className="mt-2">{dress.style}</Badge>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white rounded-lg shadow-lg w-full max-w-lg max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center p-4 border-b">
                            <h2 className="text-xl font-semibold">{editingDress ? 'Edit Dress' : 'Add New Dress'}</h2>
                            <Button size="icon" variant="ghost" onClick={() => setIsModalOpen(false)}>
                                <X className="h-4 w-4" />
                            </Button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-4 space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Name</label>
                                <Input
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Description</label>
                                <textarea
                                    className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Price</label>
                                    <Input
                                        type="number"
                                        step="0.01"
                                        value={formData.price}
                                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">SKU</label>
                                    <Input
                                        value={formData.sku}
                                        onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Style</label>
                                <select
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    value={formData.style}
                                    onChange={(e) => setFormData({ ...formData, style: e.target.value })}
                                >
                                    <option value="Modern">Modern</option>
                                    <option value="Classic">Classic</option>
                                    <option value="Boho">Boho</option>
                                    <option value="Ballgown">Ballgown</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Image</label>
                                <div className="flex gap-2 items-center">
                                    <Input
                                        placeholder="https://... or upload"
                                        value={formData.image}
                                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                        required
                                        className="flex-1"
                                    />
                                    <div className="relative">
                                        <Input
                                            type="file"
                                            className="absolute inset-0 opacity-0 cursor-pointer"
                                            onChange={handleImageUpload}
                                            accept="image/*"
                                        />
                                        <Button type="button" variant="secondary" size="sm">Upload</Button>
                                    </div>
                                </div>
                                <p className="text-xs text-gray-500">Provide a URL or upload an image.</p>
                            </div>

                            <div className="flex justify-end gap-2 pt-4">
                                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                                <Button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save'}</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
