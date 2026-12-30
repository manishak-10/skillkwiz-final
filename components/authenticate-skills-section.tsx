import Image from "next/image";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-10 md:py-14 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left side images - pre-tilted PNGs displayed clearly without extra rotation or heavy overlap */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-3 sm:gap-4 items-center">
            <div className="animate-float transition-transform duration-300 hover:scale-105 hover:-translate-y-1">
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional working at night"
                width={350}
                height={521}
                className="w-full h-auto max-h-[280px] sm:max-h-[320px] object-contain mx-auto drop-shadow-md"
              />
            </div>
            <div className="animate-float-delay-1 mt-6 sm:mt-8 transition-transform duration-300 hover:scale-105 hover:-translate-y-1">
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional in tech environment"
                width={350}
                height={521}
                className="w-full h-auto max-h-[280px] sm:max-h-[320px] object-contain mx-auto drop-shadow-md"
              />
            </div>
          </div>

          {/* Center content */}
          <div className="lg:col-span-4 text-center px-2 sm:px-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] mb-4 leading-tight">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Right side images - pre-tilted PNGs displayed clearly without extra rotation or heavy overlap */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-3 sm:gap-4 items-center">
            <div className="animate-float-delay-1 transition-transform duration-300 hover:scale-105 hover:-translate-y-1">
              <Image
                src="/images/homepage/skills_3.png"
                alt="Professional at workstation"
                width={350}
                height={520}
                className="w-full h-auto max-h-[280px] sm:max-h-[320px] object-contain mx-auto drop-shadow-md"
              />
            </div>
            <div className="animate-float-delay-2 mt-6 sm:mt-8 transition-transform duration-300 hover:scale-105 hover:-translate-y-1">
              <Image
                src="/images/homepage/skills_4.png"
                alt="Business professional looking at digital interface"
                width={350}
                height={520}
                className="w-full h-auto max-h-[280px] sm:max-h-[320px] object-contain mx-auto drop-shadow-md"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
