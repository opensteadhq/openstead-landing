/** Read generated Markdown from the docs process in the combined deployment. */
export async function fetchDocsMarkdown(file: string): Promise<Response | null> {
  const docsUrl = (process.env.OPENSTEAD_DOCS_URL || 'http://127.0.0.1:3101/docs').replace(/\/$/, '')
  try {
    const response = await fetch(`${docsUrl}/markdown/${file}`, {
      signal: AbortSignal.timeout(5000),
    })
    if (response.ok && /^text\/(markdown|plain)\b/i.test(response.headers.get('content-type') ?? '')) {
      return response
    }
    await response.body?.cancel()
  } catch {
    // The caller returns a retryable response if the docs process is unavailable.
  }
  return null
}
