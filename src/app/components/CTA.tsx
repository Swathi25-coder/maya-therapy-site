export default function CTA() {
  return (
    <section className="bg-[var(--accent)] py-32 text-center text-white">
      <div className="max-w-2xl mx-auto px-6">
        <h2 className="text-4xl font-serif mb-6">
          Ready to take the next step?
        </h2>

        <p className="text-slate-100 mb-10 leading-relaxed text-lg">
          Schedule a brief, no-obligation consultation to see if we’re a good fit.
        </p>

        <a
          href="#contact"
          className="inline-block bg-white text-slate-900 px-12 py-4 rounded-full text-sm tracking-wide
                     hover:bg-slate-100 transition"
        >
          Schedule a Consultation
        </a>
      </div>
    </section>
  );
}