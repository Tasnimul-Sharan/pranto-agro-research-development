export default function HowToVisit() {
  return (
    <section
      id="visit"
      className="relative py-20 px-6 bg-fixed bg-center bg-cover"
      style={{ backgroundImage: "url('/visit-bg.jpg')" }}
    >
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-secondary/50"></div>

      <div className="relative max-w-5xl mx-auto text-white">
        <h2 className="text-3xl font-semibold mb-6">How to Visit</h2>

        <p className="mb-4">
          <strong>Address:</strong> Horipur Village, Meghna Upazila, Comilla
          District, Bangladesh.
        </p>

        <p className="mb-4">
          <strong>Contact:</strong> Phone: +88 01318 252029 · Email:
          info@prantoardi.com · Website: www.prantoagro.com
        </p>

        <p>
          Book online, call us, or visit our Dhaka liaison office to arrange
          transport to the Meghna ghat and river crossing.
        </p>
      </div>
    </section>
  );
}
