import Image from "next/image";

export default function Hero() {
    return (
        <section className="min-h-screen flex items-center py-10">
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

                <div className="max-w-xl">
                    <h1 className="text-4xl md:text-5xl font-serif mb-6 tracking-tight">
                        Anxiety & Trauma Therapy in Santa Monica, CA
                    </h1>

                    <p className="text-slate-100 leading-relaxed mt-4">
                        You may look like you’re holding it together on the outside while feeling
                        overwhelmed, anxious, or exhausted inside. I work with adults navigating
                        anxiety, trauma, burnout, and perfectionism—offering calm, evidence-based
                        therapy to help you feel more grounded and at ease.
                    </p>

                    <a
                        href="#contact"
                        className="inline-block mt-8 bg-[var(--accent)]/90 hover:bg-[var(--accent)] transition text-white px-8 py-4 rounded-full text-sm tracking-wide"
                    >
                        Schedule a Free Consultation
                    </a>

                    <p className="text-xs text-slate-300 mt-4 italic">
                        No pressure — just a brief call to see if we’re a good fit.
                    </p>
                </div>

                <div className="bg-white p-2 rounded-3xl shadow-lg">
                    <Image
                        src="/images/hlo.webp"
                        width={600}
                        height={400}
                        alt="Calm therapy space in Santa Monica"
                        className="rounded-3xl object-cover h-[360px] md:h-[520px] w-full"
                    />
                </div>

            </div>
        </section>
    );
}
