"use client";

import SectionHeader from "./SectionHeader";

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

        <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow border border-gray-200 z-0 pointer-events-none">
          <iframe
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/zqslyTDy9eQ?autoplay=1&mute=1&loop=1&playlist=zqslyTDy9eQ&controls=1&rel=0&modestbranding=1"
            title="Pranto Agro Research & Development Initiatives Documentary 2025"
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
}
