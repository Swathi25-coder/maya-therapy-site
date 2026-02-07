export default function About() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <img
          src="/images/maya.png"
          alt="Dr. Maya Reynolds, PsyD"
          className="rounded-3xl"
        />
        <div>
          <h2 className="text-3xl font-serif mb-6">
            Meet Dr. Maya Reynolds, PsyD
          </h2>
          <p className="text-white leading-relaxed">
            I’m a licensed psychologist based in Santa Monica, California, working
            with adults seeking relief from anxiety, trauma, and burnout through
            compassionate, evidence-based care.
          </p>
        </div>
      </div>
    </section>
  );
}
