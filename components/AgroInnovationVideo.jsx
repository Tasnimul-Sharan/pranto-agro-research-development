// "use client";

// import SectionHeader from "./SectionHeader";

// export default function AgroInnovationVideo() {
//   return (
//     <section className="py-20 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-6 md:px-0">
//         <SectionHeader
//           subtitle="Agro Innovation Showcase"
//           title="Inside Modern Agriculture & Sustainable Development"
//           description="Explore a powerful visual story highlighting modern agricultural practices, sustainability, and innovation shaping the future of farming in Bangladesh."
//           align="center"
//         />

//         <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow border border-gray-200 z-0">
//           <iframe
//             className="absolute inset-0 w-full h-full"
//             src="https://www.youtube.com/embed/xR62m6KnbWY?autoplay=1&mute=1&controls=1&rel=0&modestbranding=1"
//             title="Modern Agriculture & Sustainability Documentary"
//             frameBorder="0"
//             allow="autoplay; fullscreen; picture-in-picture"
//             referrerPolicy="strict-origin-when-cross-origin"
//             allowFullScreen
//           ></iframe>
//         </div>
//       </div>
//     </section>
//   );
// }
"use client";

import SectionHeader from "./SectionHeader";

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

        <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow border border-gray-200 z-0 pointer-events-none">
          <iframe
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/xR62m6KnbWY?autoplay=1&mute=1&controls=1&rel=0&modestbranding=1"
            title="Modern Agriculture & Sustainability Documentary"
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
