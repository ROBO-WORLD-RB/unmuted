import type { Metadata } from "next";
import RsvpAdmin from "./RsvpAdmin";

export const metadata: Metadata = { title: "RSVPs (team)", robots: { index: false, follow: false } };

export default function Page() {
  return <RsvpAdmin />;
}
