import { NextResponse } from 'next/server'

export function proxy(request: Request) {
  const host = request.headers.get('host')?.toLowerCase().split(':')[0]
  if (
    (host === 'openstead.tech' || host === 'www.openstead.tech') &&
    (request.method === 'GET' || request.method === 'HEAD')
  ) {
    const { pathname, search } = new URL(request.url)
    const destination = new URL('https://openstead.io')
    destination.pathname = pathname
    destination.search = search
    return NextResponse.redirect(destination, 308)
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|_next/data|favicon.ico|__nextjs).*)'],
}
