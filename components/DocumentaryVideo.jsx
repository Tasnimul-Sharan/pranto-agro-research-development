"use client";

import SectionHeader from "./SectionHeader";
import DeferredVideo from "./DeferredVideo";

export default function DocumentaryVideo() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-0">
        <SectionHeader
          subtitle="Pranto Agro Documentary"
          title="Pranto ARDI: Bangladesh’s First Smart Agro-Tourism Experience"
          description="A visual journey through sustainable farming, research, aquaculture, and eco-tourism at Pranto Agro. Discover how innovation and nature grow together in the heart of Bangladesh."
          align="center"
        />

        <DeferredVideo
          src="https://www.youtube.com/embed/zqslyTDy9eQ?autoplay=1&mute=1&loop=1&playlist=zqslyTDy9eQ&controls=1&rel=0&modestbranding=1"
          title="Pranto Agro Research & Development Initiatives Documentary 2025"
        />
      </div>
    </section>
  );
}
