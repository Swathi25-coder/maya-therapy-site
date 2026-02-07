import Image from "next/image";

export default function About() {
  return (
    <section className="py-32 bg-[#3f7fa3]">
  <div className="max-w-7xl mx-auto px-6">
    <div className="grid lg:grid-cols-2 gap-20 items-center">
      
      {/* Image */}
      <div className="bg-white p-2 rounded-[2rem] shadow-xl">
        <Image
          src="/images/maya.png"
          alt="Dr. Maya Reynolds, PsyD"
          className="rounded-[1.75rem] object-cover w-full h-[540px]"
          width={500}
          height={500}
        />
      </div>

      {/* Text */}
      <div className="max-w-lg">
        <p className="text-xs uppercase tracking-widest text-slate-200 mb-4">
          About the therapist
        </p>

        <h2 className="text-4xl font-serif text-white mb-6 leading-tight">
          Meet Dr. Maya Reynolds, PsyD
        </h2>

        <p className="text-slate-100 leading-relaxed text-lg">
          I’m a licensed psychologist based in Santa Monica, California, working
          with adults seeking relief from anxiety, trauma, and burnout through
          compassionate, evidence-based care.
        </p>
      </div>

    </div>
  </div>
</section>
  );
}
