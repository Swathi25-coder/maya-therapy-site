const services = [
  {
    title: "Anxiety Therapy in Santa Monica",
    desc: "Support for chronic worry, overthinking, and nervous system overwhelm using CBT, mindfulness, and body-based approaches.",
  },
  {
    title: "Trauma Therapy & EMDR",
    desc: "Trauma-informed therapy for experiences that continue to affect your present, offered at a pace that feels safe and collaborative.",
  },
  {
    title: "Burnout & Perfectionism",
    desc: "Therapy for adults feeling depleted by high expectations, people-pleasing, and constant pressure to perform.",
  },
];

export default function Services() {
  return (
    <section className="py-28 bg-slate-100">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif mb-6 text-slate-900">
            How I can support you
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            I work with adults who are navigating emotional overwhelm, life transitions,
            and the long-term effects of stress and trauma.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 bg-slate-300 p-10 rounded-3xl">
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-white p-10 rounded-3xl shadow-sm"
            >
              <h3 className="font-serif text-xl mb-4 text-slate-900">
                {s.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
