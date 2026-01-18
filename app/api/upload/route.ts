import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions, isAdminSession } from '@/lib/auth'
import { writeFile, mkdir } from 'fs/promises'
import path from 'path'

export async function POST(req: Request) {
    const session = await getServerSession(authOptions)
    if (!session || !isAdminSession(session)) return new NextResponse('Unauthorized', { status: 401 })

    try {
        const formData = await req.formData()
        const file = formData.get('file') as File
        if (!file) return new NextResponse('No file uploaded', { status: 400 })

        const buffer = Buffer.from(await file.arrayBuffer())
        const filename = Date.now() + '_' + file.name.replaceAll(" ", "_")

        const uploadDir = path.join(process.cwd(), 'public/uploads')
        await mkdir(uploadDir, { recursive: true })

        await writeFile(path.join(uploadDir, filename), buffer)

        return NextResponse.json({ url: `/uploads/${filename}` })
    } catch (error) {
        console.error('Upload error:', error)
        return new NextResponse('Internal Server Error', { status: 500 })
    }
}
