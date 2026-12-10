"use client";

import SectionHeader from "./SectionHeader";
import DeferredVideo from "./DeferredVideo";

export default function AgroInnovationVideo() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-0">
        <SectionHeader
          subtitle="Agro Innovation Showcase"
          title="Inside Modern Agriculture & Sustainable Development"
          description="Explore a powerful visual story highlighting modern agricultural practices, sustainability, and innovation shaping the future of farming in Bangladesh."
          align="center"
        />

        <DeferredVideo
          src="https://www.youtube.com/embed/xR62m6KnbWY?autoplay=1&mute=1&controls=1&rel=0&modestbranding=1"
          title="Modern Agriculture & Sustainability Documentary"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </section>
  );
}
