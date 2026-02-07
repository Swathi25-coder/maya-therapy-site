import Image from "next/image";

export default function Hero() {
    return (
        <section className="min-h-screen flex items-center">
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

                <div>
                    <h1 className="text-4xl md:text-5xl font-serif mb-6">
                        Anxiety & Trauma Therapy in Santa Monica, CA
                    </h1>

                    <p className="text-lg text-slate-600 leading-relaxed mb-8">
                        You may look like you’re holding it together on the outside while feeling
                        overwhelmed, anxious, or exhausted inside. I work with adults navigating
                        anxiety, trauma, burnout, and perfectionism—offering calm, evidence-based
                        therapy to help you feel more grounded and at ease.
                    </p>

                    <a
                        href="#contact"
                        className="inline-block bg-[var(--accent)] text-white px-8 py-4 rounded-full text-sm tracking-wide"
                    >
                        Schedule a Free Consultation
                    </a>

                    <p className="text-sm text-slate-500 mt-3">
                        A brief, no-obligation call to see if we’re a good fit.
                    </p>
                </div>
                <div className="bg-white p-4 rounded-3xl shadow-lg">
                    <Image
                        src="/images/hlo.webp"
                        width={600}
                        height={400}
                        alt="Calm therapy space in Santa Monica"
                        className="rounded-3xl object-cover h-[520px] w-full"
                    />
                </div>
            </div>
        </section>
    );
}
