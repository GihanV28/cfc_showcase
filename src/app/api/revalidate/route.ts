import { revalidateTag, revalidatePath } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'
import { parseBody } from 'next-sanity/webhook'

// Secret for validating webhook requests
const REVALIDATION_SECRET = process.env.REVALIDATION_SECRET

export async function POST(request: NextRequest) {
  try {
    // Parse the webhook body
    const { body, isValidSignature } = await parseBody<{
      _type: string
      slug?: { current: string }
    }>(request, REVALIDATION_SECRET)

    // Validate the webhook signature
    if (!isValidSignature) {
      return NextResponse.json(
        { message: 'Invalid signature', isValidSignature },
        { status: 401 }
      )
    }

    if (!body?._type) {
      return NextResponse.json(
        { message: 'Bad Request - missing _type' },
        { status: 400 }
      )
    }

    // Revalidate based on content type
    const type = body._type

    switch (type) {
      case 'menuItem':
        // Revalidate all menu pages
        revalidateTag('menu')
        revalidatePath('/menu/breakfast')
        revalidatePath('/menu/lunch')
        revalidatePath('/menu/dinner')
        revalidatePath('/menu/snacks')
        revalidatePath('/home')
        break

      case 'setMenu':
        revalidateTag('setMenu')
        revalidatePath('/menu/set-menu')
        revalidatePath('/home')
        break

      case 'partyPackage':
        revalidateTag('partyPackage')
        revalidatePath('/menu/party')
        revalidatePath('/home')
        break

      case 'category':
        revalidateTag('category')
        revalidatePath('/home')
        break

      case 'location':
        revalidateTag('location')
        revalidatePath('/')
        revalidatePath('/home')
        break

      default:
        // Revalidate everything for unknown types
        revalidateTag('all')
        revalidatePath('/', 'layout')
    }

    return NextResponse.json({
      status: 200,
      revalidated: true,
      now: Date.now(),
      body,
    })
  } catch (error) {
    console.error('Revalidation error:', error)
    return NextResponse.json(
      { message: 'Error revalidating', error: String(error) },
      { status: 500 }
    )
  }
}
