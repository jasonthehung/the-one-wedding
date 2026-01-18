import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions, isAdminSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(req: Request) {
    const session = await getServerSession(authOptions)
    if (!session || !isAdminSession(session)) return new NextResponse('Unauthorized', { status: 401 })

    try {
        const body = await req.json()
        const { name, description, price, style, image, sku } = body

        const dress = await prisma.dress.create({
            data: {
                name,
                description,
                price: parseFloat(price),
                style,
                image,
                sku
            }
        })

        return NextResponse.json(dress)
    } catch (error) {
        console.error('Error creating dress:', error)
        return new NextResponse('Internal Server Error', { status: 500 })
    }
}

export async function PUT(req: Request) {
    const session = await getServerSession(authOptions)
    if (!session || !isAdminSession(session)) return new NextResponse('Unauthorized', { status: 401 })

    try {
        const body = await req.json()
        const { id, name, description, price, style, image, sku } = body

        const dress = await prisma.dress.update({
            where: { id },
            data: {
                name,
                description,
                price: parseFloat(price),
                style,
                image,
                sku
            }
        })

        return NextResponse.json(dress)
    } catch (error) {
        console.error('Error updating dress:', error)
        return new NextResponse('Internal Server Error', { status: 500 })
    }
}

export async function DELETE(req: Request) {
    const session = await getServerSession(authOptions)
    if (!session || !isAdminSession(session)) return new NextResponse('Unauthorized', { status: 401 })

    try {
        const { searchParams } = new URL(req.url)
        const id = searchParams.get('id')

        if (!id) return new NextResponse('Missing ID', { status: 400 })

        await prisma.dress.delete({
            where: { id }
        })

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error('Error deleting dress:', error)
        return new NextResponse('Internal Server Error', { status: 500 })
    }
}
