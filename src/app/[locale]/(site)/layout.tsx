/** CMS pages fetch from Payload — render on demand so deploy build does not hit the DB. */
export const dynamic = "force-dynamic";

export default function SiteGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
