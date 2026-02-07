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
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        {services.map((s) => (
          <div key={s.title} className="bg-white p-8 rounded-3xl">
            <h3 className="font-serif text-xl mb-4">{s.title}</h3>
            <p className="text-black">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
