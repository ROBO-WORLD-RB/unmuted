import AnnouncementsStrip from "@/components/home/AnnouncementsStrip";
import Artists from "@/components/home/Artists";
import Countdown from "@/components/home/Countdown";
import Edition from "@/components/home/Edition";
import Experience from "@/components/home/Experience";
import FinalDeclaration from "@/components/home/FinalDeclaration";
import Founder from "@/components/home/Founder";
import Future from "@/components/home/Future";
import GetInvolved from "@/components/home/GetInvolved";
import Hero from "@/components/home/Hero";
import MediaSection from "@/components/home/MediaSection";
import Movement from "@/components/home/Movement";
import VisionMission from "@/components/home/VisionMission";
import { WaveDivider } from "@/components/graphics";
import { getEditions, getSiteData } from "@/lib/data";

export default async function HomePage() {
  const [{ settings, edition, artists, media, announcements }, editions] = await Promise.all([getSiteData(), getEditions()]);
  return (
    <>
      <Hero edition={edition} />
      <AnnouncementsStrip announcements={announcements} />
      <Countdown edition={edition} />
      <Movement settings={settings} />
      <WaveDivider className="h-12 w-full opacity-50" />
      <VisionMission settings={settings} />
      <Experience />
      <Founder founder={settings.founder} />
      <Artists artists={artists} />
      <Edition edition={edition} />
      <MediaSection media={media} />
      <Future settings={settings} editions={editions} />
      <GetInvolved />
      <FinalDeclaration />
    </>
  );
}
