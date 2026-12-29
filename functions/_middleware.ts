/**
 * Cloudflare Pages Middleware: Canonical Host Redirect
 * Redirects https://www.2027tizirank.com/* (and http://www.*) -> 301 https://2027tizirank.com/*
 * Preserves full pathname and query string. Leaves apex domain and pages.dev untouched.
 */
interface PagesMiddlewareContext {
  request: Request
  next: () => Promise<Response>
}

export async function onRequest(context: PagesMiddlewareContext): Promise<Response> {
  const url = new URL(context.request.url)

  if (url.hostname === 'www.2027tizirank.com') {
    url.protocol = 'https:'
    url.hostname = '2027tizirank.com'
    return Response.redirect(url.toString(), 301)
  }

  return context.next()
}
