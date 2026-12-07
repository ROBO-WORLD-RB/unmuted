import PageHero from "@/components/pages/PageHero";
import { LegalPage } from "@/components/pages/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "How The Unmuted Experience collects, uses and protects personal information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy policy" />
      <LegalPage>
        <h2>What we collect</h2>
        <p>We collect only what is needed to respond to you. Depending on the form you use, this may include:</p>
        <ul>
          <li>your name and email address;</li>
          <li>your phone number, where a form asks for it;</li>
          <li>details you choose to give in a registration, application or message, such as your skills, ministry, links to your music, or the content of your enquiry;</li>
          <li>a record that you gave consent when submitting.</li>
        </ul>
        <h2>How we use it</h2>
        <p>We use your information to manage event registration or interest, review volunteer, artist and partnership applications, and reply to your messages. We do not sell your personal information.</p>
        <h2>Where it is stored</h2>
        <p>Submissions are stored in a database hosted by Supabase. Access is limited to authorised members of the organising team.</p>
        <h2>How long we keep it</h2>
        <p>We keep information only as long as needed for the purpose it was given, for example while an event is organised or an application is considered, and then delete or archive it.</p>
        <h2>Your choices</h2>
        <p>You may ask to see, correct or delete the information you submitted. Use the <a className="text-electric-glow underline" href="/contact">contact page</a> to make a request.</p>
        <h2>Changes</h2>
        <p>We may update this policy as the movement grows. The latest version will always be on this page.</p>
      </LegalPage>
    </>
  );
}
