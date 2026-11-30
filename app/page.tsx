import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingNav } from "@/components/layout/FloatingNav";
import { Hero } from "@/components/sections/Hero";
import { OurStory } from "@/components/sections/OurStory";
import { Proposal } from "@/components/sections/Proposal";
import { WeddingEvents } from "@/components/sections/WeddingEvents";
import { OrderOfService } from "@/components/sections/OrderOfService";
import { Hymns } from "@/components/sections/Hymns";
import { Itinerary } from "@/components/sections/Itinerary";
import { DressCode } from "@/components/sections/DressCode";
import { Gallery } from "@/components/sections/Gallery";
import { Gifts } from "@/components/sections/Gifts";
import { Rsvp } from "@/components/sections/Rsvp";
import { Closing } from "@/components/sections/Closing";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="w-full pt-20 bg-surface min-h-[calc(100vh-80px)]">
        <Hero />
        <OurStory />
        <Proposal />
        <WeddingEvents />
        <OrderOfService />
        <Hymns />
        <Itinerary />
        <DressCode />
        <Gallery />
        <Gifts />
        <Rsvp />
        <Closing />
      </main>
      <Footer />
      <FloatingNav />
    </>
  );
}