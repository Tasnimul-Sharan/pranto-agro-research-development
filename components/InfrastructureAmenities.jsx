import {
  FaHome,
  FaUtensils,
  FaChalkboardTeacher,
  FaBinoculars,
  FaFish,
  FaSolarPanel,
  FaSeedling,
} from "react-icons/fa";
import SectionHeader from "./SectionHeader";

const amenitiesData = [
  {
    icon: FaHome,
    title: "Lodging",
    description:
      "10 cottages with twin beds, private bathrooms, and verandas overlooking lush greenery.",
  },
  {
    icon: FaUtensils,
    title: "Dining Hall",
    description:
      "Organic, farm-fresh meals prepared daily using locally grown and seasonal produce.",
  },
  {
    icon: FaChalkboardTeacher,
    title: "Seminar Hall",
    description:
      "A 60-seat seminar hall designed for workshops, training programs, and research presentations.",
  },
  {
    icon: FaBinoculars,
    title: "Observation Deck",
    description:
      "An elevated viewing platform offering panoramic views of the Meghna River and the island.",
  },
  {
    icon: FaFish,
    title: "Fishing & Farm Equipment",
    description:
      "Fishing gear and essential farm tools available for hands-on rural and aquaculture experiences.",
  },
  {
    icon: FaSolarPanel,
    title: "Sustainable Facilities",
    description:
      "Solar-powered lighting and rainwater harvesting systems supporting eco-friendly operations.",
  },
];

export default function InfrastructureAmenities() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-emerald-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <SectionHeader
            icon={<FaSeedling className="text-4xl text-primary" />}
            subtitle="Infrastructure"
            title="Infrastructure & Amenities"
            description="Pranto Agro offers thoughtfully designed lodging, organic dining, learning spaces, and sustainable facilities—ensuring comfort while staying deeply connected with nature."
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {amenitiesData.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-3xl p-8 border border-emerald-100
                hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-green-100 mb-5 group-hover:bg-primary transition">
                  <Icon className="w-7 h-7 text-primary group-hover:text-white transition" />
                </div>

                <h4 className="font-semibold text-xl mb-3 text-gray-900">
                  {item.title}
                </h4>

                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
