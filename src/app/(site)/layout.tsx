import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import RsvpModal from "@/components/forms/RsvpModal";
import { getSiteData } from "@/lib/data";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { settings, edition } = await getSiteData();
  return (
    <>
      <a
        href="#main"
        className="sr-only-focusable fixed left-4 top-4 z-[100] rounded-full bg-electric px-5 py-2 font-heading text-sm font-semibold text-white"
      >
        Skip to content
      </a>
      <SiteHeader edition={edition} />
      <main id="main">{children}</main>
      <SiteFooter settings={settings} edition={edition} />
      <RsvpModal flyer={edition.heroImageUrl} title={edition.title} />
    </>
  );
}
