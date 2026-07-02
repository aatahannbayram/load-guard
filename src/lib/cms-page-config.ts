/** CMS slug pages: build on first request (ISR) to avoid DB pool exhaustion at deploy. */
export async function generateCmsSlugParams(): Promise<
  Array<{ locale: string; slug: string }>
> {
  return [];
}
