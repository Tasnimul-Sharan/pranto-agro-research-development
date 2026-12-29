import Image from "next/image";
import { FaSeedling } from "react-icons/fa";

export default function FutureGoals() {
  const goals = [
    {
      number: "01",
      title: "Develop a 50-bed eco-lodge with extended amenities",
    },
    { number: "02", title: "Introduce exotic crops and hydroponic farming" },
    { number: "03", title: "Launch certified agro-education programs" },
    {
      number: "04",
      title: "Create a digital archive of agricultural knowledge",
    },
    { number: "05", title: 'Host an annual "Agro-Fair Festival"' },
  ];

  return (
    <section className="bg-primary text-white py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:justify-between md:items-center mb-16">
        <div className="md:w-1/2">
          <div className="flex items-center w-max gap-2 border-2 border-primary text-primary px-3 py-2 rounded-full bg-white shadow-sm hover:shadow-md transition">
            <span className="text-xl">
              <FaSeedling />
            </span>
            <p className="uppercase tracking-[0.2em] text-sm font-semibold">
              Our Goals
            </p>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 leading-tight">
            Future Goals for Agricultural Excellence
          </h2>
        </div>

        <p className="md:w-1/2 mt-6 md:mt-2 text-white/90 leading-relaxed md:pl-10">
          To ensure long-term sustainability, innovation, and prosperity, we aim
          to strengthen our agricultural initiatives through research,
          education, and modern technology.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-stretch">
        <div className="rounded-2xl overflow-hidden">
          <Image
            src="/future1.jpg"
            alt="Future Goals"
            width={1200}
            height={1200}
            sizes="(max-width: 768px) 90vw, 45vw"
            className="object-cover w-full h-full transform hover:scale-105 transition-all duration-700"
          />
        </div>

        <div className="bg-white/10 rounded-2xl p-8 backdrop-blur-sm flex flex-col justify-center">
          <div className="space-y-6">
            {goals.map((goal) => (
              <div
                key={goal.number}
                className="flex items-center gap-4 border-b border-white/20 pb-4 last:border-0"
              >
                <div
                  className="text-4xl font-extrabold min-w-[50px] text-transparent"
                  style={{
                    WebkitTextStroke: "1.5px white",
                    color: "transparent",
                  }}
                >
                  {goal.number}
                </div>

                <h3 className="text-xl font-semibold leading-snug">
                  {goal.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
