import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0b0b0b] text-[#eaeaea]">
      <div className="max-w-2xl mx-auto px-6 py-20 md:py-28">

        {/* Name */}
        <h1
          className="text-5xl md:text-6xl font-medium tracking-wide mb-16 md:mb-20"
          style={{ fontFamily: "var(--font-geist-sans)" }}
        >
          Maya Puterman
        </h1>

        {/* Portrait — replace /portrait-placeholder.svg with your real photo */}
        <div className="mb-16 md:mb-20 flex justify-center">
          <div className="relative w-52 h-52 md:w-64 md:h-64 rounded-2xl overflow-hidden bg-[#1a1a1a]">
            <Image
              src="/portrait-placeholder.svg"
              alt="Maya Puterman"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Personal Note */}
        <section className="space-y-5 text-[15px] md:text-base leading-relaxed text-[#d0d0d0]">
          <p>Hi, I&apos;m Maya.</p>

          <p>
            I&apos;m an engineering student at Duke who loves building things —
            from startups to community projects.
          </p>

          <p>
            I founded{" "}
            <span className="text-[#eaeaea] font-medium">Fresh Opportunities</span>
            , a nonprofit helping students recover surplus food and deliver it
            to community fridges.
          </p>

          <p>
            I&apos;m also building small ventures, experimenting with ideas, and
            exploring the intersection of technology, entrepreneurship, and
            social impact.
          </p>

          <p>
            Outside of that, you&apos;ll probably find me running in Central
            Park, drinking matcha, sketching product ideas, or planning the
            next thing I want to build.
          </p>

          <p className="text-[#666666] pt-4">
            This site will slowly grow as I document projects, ideas, and
            experiments.
          </p>
        </section>

      </div>
    </main>
  );
}
