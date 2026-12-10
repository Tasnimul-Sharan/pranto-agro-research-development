import {
  FaSeedling,
  FaHandsHelping,
  FaChalkboardTeacher,
  FaPhotoVideo,
} from "react-icons/fa";
import SectionHeader from "./SectionHeader";

export default function AgroMuseum() {
  return (
    <section className="py-20 px-6 md:px-0 bg-white">
      <div className="max-w-7xl mx-auto text-center">
        <SectionHeader
          icon={<FaSeedling className="text-3xl text-green-600" />}
          subtitle="Agro Museum"
          title="A Heritage Project"
          description="The Agro-Museum at Pranto Agro proudly showcases the rich legacy of
          Bangladeshi agriculture—from ancient hand tools to modern
          mechanization. It serves as a bridge between the past and present,
          offering visitors a hands-on educational experience about the
          evolution of farming and rural life."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
          <div className="bg-emerald-50 rounded-2xl shadow p-6 hover:shadow-lg transition">
            <FaHandsHelping className="text-green-700 w-8 h-8 mb-3" />
            <h4 className="font-semibold text-lg mb-2">
              Traditional & Modern Tools
            </h4>
            <p className="text-gray-700">
              Exhibits showcasing farming tools from hand-crafted ploughs to
              modern agricultural machinery.
            </p>
          </div>

          <div className="bg-emerald-50 rounded-2xl shadow p-6 hover:shadow-lg transition">
            <FaSeedling className="text-green-700 w-8 h-8 mb-3" />
            <h4 className="font-semibold text-lg mb-2">
              Indigenous Seed Banks
            </h4>
            <p className="text-gray-700">
              Preserving Bangladesh’s traditional seed varieties and promoting
              sustainable farming practices.
            </p>
          </div>

          <div className="bg-emerald-50 rounded-2xl shadow p-6 hover:shadow-lg transition">
            <FaChalkboardTeacher className="text-green-700 w-8 h-8 mb-3" />
            <h4 className="font-semibold text-lg mb-2">
              Educational & Interactive Displays
            </h4>
            <p className="text-gray-700">
              Interactive exhibits designed for students and children to learn
              through hands-on experiences and models.
            </p>
          </div>

          <div className="bg-emerald-50 rounded-2xl shadow p-6 hover:shadow-lg transition">
            <FaPhotoVideo className="text-green-700 w-8 h-8 mb-3" />
            <h4 className="font-semibold text-lg mb-2">
              For Researchers & Photographers
            </h4>
            <p className="text-gray-700">
              A nostalgic and educational space perfect for school groups,
              researchers, and photographers exploring rural heritage.
            </p>
          </div>
        </div>

        <p className="text-gray-700 max-w-3xl mx-auto mt-12">
          This museum stands as both an educational resource for students and a
          heartfelt reminder for adults of Bangladesh’s deep-rooted agricultural
          traditions.
        </p>
      </div>
    </section>
  );
}
