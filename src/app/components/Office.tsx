export default function Office() {
  return (
    <section className="bg-white py-28">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        
        <div>
          <h2 className="text-4xl font-serif mb-6">
            A quiet, grounded space to begin therapy
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            My Santa Monica office is designed to feel calm, private, and welcoming.
            Natural light and warm textures help you settle in and feel at ease.
          </p>
          <p className="text-sm text-slate-500">
            📍 Santa Monica, CA <br />
            🪑 In-person & California telehealth <br />
            🔒 Private, confidential setting
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <img src="/images/office1.jpeg" className="rounded-3xl col-span-2" />
          <img src="/images/office2.jpeg" className="rounded-3xl" />
          <img src="/images/office3.jpg" className="rounded-3xl" />
        </div>

      </div>
    </section>
  );
}
