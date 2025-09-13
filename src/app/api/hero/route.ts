import { NextResponse } from 'next/server'
import { getHeroImageUrl } from '../../../lib/config'

export async function GET() {
  const url = getHeroImageUrl()
  return NextResponse.json({ url })
}




