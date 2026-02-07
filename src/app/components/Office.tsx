export default function Office() {
  return (
    <section className="bg-slate-50 py-32">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">

        {/* Text */}
        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-widest text-slate-500 mb-4">
            The office
          </p>

          <h2 className="text-4xl font-serif mb-6 leading-tight text-slate-900">
            A quiet, grounded space to begin therapy
          </h2>

          <p className="text-slate-600 leading-relaxed mb-6 text-lg">
            My Santa Monica office is designed to feel calm, private, and welcoming.
            Natural light and warm textures help you settle in and feel at ease.
          </p>

          <ul className="text-sm text-slate-500 space-y-2">
            <li>📍 Santa Monica, CA</li>
            <li>🪑 In-person & California telehealth</li>
            <li>🔒 Private, confidential setting</li>
          </ul>
        </div>

        {/* Images */}
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2 bg-white p-2 rounded-3xl shadow-lg">
            <img
              src="/images/office1.jpeg"
              alt="Therapy office interior"
              className="rounded-3xl object-cover w-full h-[300px]"
            />
          </div>

          <div className="bg-white p-2 rounded-3xl shadow-lg">
            <img
              src="/images/office2.jpeg"
              alt="Calm therapy seating"
              className="rounded-3xl object-cover w-full h-[220px]"
            />
          </div>

          <div className="bg-white p-2 rounded-3xl shadow-lg">
            <img
              src="/images/office3.jpg"
              alt="Warm therapy space details"
              className="rounded-3xl object-cover w-full h-[220px]"
            />
          </div>
        </div>

      </div>
    </section>
  );
}