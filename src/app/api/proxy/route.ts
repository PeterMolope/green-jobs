import { NextRequest, NextResponse } from 'next/server'

const BACKEND_URL = process.env.BACKEND_URL

export async function GET(request: NextRequest) {
  const { searchParams, pathname } = new URL(request.url)
  const proxyPath = searchParams.get('path') || pathname.replace('/api/proxy', '')
  
  if (!proxyPath) {
    return NextResponse.json({ error: 'Missing proxy path' }, { status: 400 })
  }

  try {
    const response = await fetch(`${BACKEND_URL}${proxyPath}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Green-Jobs-Frontend/1.0'
      },
    })

    if (!response.ok) {
      return NextResponse.json(
        { error: `Backend error: ${response.status}` },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Proxy GET error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  const { searchParams, pathname } = new URL(request.url)
  const proxyPath = searchParams.get('path') || pathname.replace('/api/proxy', '')
  
  if (!proxyPath) {
    return NextResponse.json({ error: 'Missing proxy path' }, { status: 400 })
  }

  try {
    const body = await request.json()
    
    const response = await fetch(`${BACKEND_URL}${proxyPath}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Green-Jobs-Frontend/1.0'
      },
      body: JSON.stringify(body),
    })

    if (!response.ok) {
      return NextResponse.json(
        { error: `Backend error: ${response.status}` },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Proxy POST error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  const { searchParams, pathname } = new URL(request.url)
  const proxyPath = searchParams.get('path') || pathname.replace('/api/proxy', '')
  
  if (!proxyPath) {
    return NextResponse.json({ error: 'Missing proxy path' }, { status: 400 })
  }

  try {
    const body = await request.json()
    
    const response = await fetch(`${BACKEND_URL}${proxyPath}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Green-Jobs-Frontend/1.0'
      },
      body: JSON.stringify(body),
    })

    if (!response.ok) {
      return NextResponse.json(
        { error: `Backend error: ${response.status}` },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Proxy PUT error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  const { searchParams, pathname } = new URL(request.url)
  const proxyPath = searchParams.get('path') || pathname.replace('/api/proxy', '')
  
  if (!proxyPath) {
    return NextResponse.json({ error: 'Missing proxy path' }, { status: 400 })
  }

  try {
    const response = await fetch(`${BACKEND_URL}${proxyPath}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Green-Jobs-Frontend/1.0'
      },
    })

    if (!response.ok) {
      return NextResponse.json(
        { error: `Backend error: ${response.status}` },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Proxy DELETE error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
