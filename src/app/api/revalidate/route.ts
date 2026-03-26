// app/api/revalidate/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'

export async function POST(request: NextRequest) {
  const tag = request.nextUrl.searchParams.get('tag')

  if (!tag) {
    return NextResponse.json({ message: 'Missing tag param' }, { status: 400 })
  }

  // Force an immediate cache purge for this tag on the CDN
  revalidateTag(tag, { expire: 0 })

  return NextResponse.json({ revalidated: true, now: Date.now(), tag })
}