import PageHero from "@/components/pages/PageHero";
import { LegalPage } from "@/components/pages/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Terms & Conditions",
  description: "Terms for using The Unmuted Experience website and submitting forms.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms & conditions" />
      <LegalPage>
        <h2>Using this website</h2>
        <p>This website provides information about The Unmuted Experience, presented by Jeffrey De Rapper. By using it, you agree to use it lawfully and respectfully.</p>
        <h2>Information may change</h2>
        <p>Event details such as time, programme, admission and artists may change or be announced later. The latest information is always on the website.</p>
        <h2>Forms and submissions</h2>
        <p>Please give accurate information. Submitting a registration or application does not guarantee a place, a role or a partnership. Acceptance is confirmed by the organising team.</p>
        <h2>Attending events</h2>
        <p>Admission arrangements, where they apply, are published on the event page. Attendees are asked to respect the venue, staff, other guests and the Christ-centred nature of the gathering.</p>
        <h2>Content and intellectual property</h2>
        <p>Text, designs, logos and media on this website belong to The Unmuted Experience or its contributors. Please do not reuse them without permission.</p>
        <h2>Links to other sites</h2>
        <p>Artist and social links lead to sites we do not control. We are not responsible for their content.</p>
        <h2>Contact</h2>
        <p>Questions about these terms can be sent through the <a className="text-electric-glow underline" href="/contact">contact page</a>.</p>
      </LegalPage>
    </>
  );
}
