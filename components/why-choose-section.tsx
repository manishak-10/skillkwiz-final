import Link from "next/link";

export default function WhyChooseSection() {
  return (
    <section className="py-12 md:py-16 text-white relative overflow-hidden">
      {/* Background visual layers */}
      <div className="absolute inset-0 flex flex-col pointer-events-none">
        <div className="w-full h-[45%] relative">
          <img
            src="/images/homepage/why_choose_banner_2.png"
            alt=""
            className="w-full h-full object-cover"
            aria-hidden="true"
          />
        </div>
        <div className="w-full h-[15%] bg-white" />
        <div className="w-full h-[40%] relative">
          <img
            src="/images/homepage/why_choose_banner_2.png"
            alt=""
            className="w-full h-full object-cover"
            aria-hidden="true"
          />
          <div className="absolute inset-0 flex justify-center items-center opacity-50 overflow-hidden">
            <img
              src="/images/homepage/home_globe.gif"
              alt=""
              className="w-full max-w-xl object-contain"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-2">
          Why Choose{" "}
          <span className="text-white">
            Skill<span className="text-[#f73e5d]">Kwiz</span>
          </span>{" "}
          ?
        </h2>
        <p className="text-center max-w-3xl mx-auto mb-10 text-sm sm:text-base text-white/95">
          Discover our unique value propositions designed to enhance your
          recruitment strategy.
          <br className="hidden sm:inline" /> Experience the difference
          SkillKwiz can make in your organization.
        </p>

        {/* Responsive 3-card row: crisp, uncropped, smoothly animated on hover */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-12 lg:mb-14 py-2">
          {/* Skill Library Card */}
          <div className="bg-white rounded-xl p-6 text-black shadow-xl flex flex-col items-center text-center transition-all duration-300 lg:-rotate-3 lg:translate-y-2 hover:rotate-0 hover:-translate-y-2 hover:shadow-2xl">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                <img
                  src="/images/homepage/books.gif"
                  alt="Skill Library icon"
                  className="w-14 h-14 object-contain"
                />
              </div>
            </div>
            <h3 className="text-[#00418d] text-xl font-bold mb-3">
              Skill Library
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              Access our extensive library of skill assessments covering
              technical, professional, and soft skills for comprehensive
              candidate evaluation.
            </p>
          </div>

          {/* Secure Testing Card */}
          <div className="bg-white rounded-xl p-6 text-black shadow-2xl flex flex-col items-center text-center transition-all duration-300 md:z-20 lg:-translate-y-2 hover:-translate-y-4">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                <img
                  src="/images/homepage/guard.gif"
                  alt="Secure Testing icon"
                  className="w-14 h-14 object-contain"
                />
              </div>
            </div>
            <h3 className="text-[#00418d] text-xl font-bold mb-3">
              Secure Testing
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              Our testing is done in secure content-aware environments.
              Candidates are authenticated through multiple identification
              layers including biometric verification such as facial
              recognition, security numbers, which are then periodically
              validated throughout the test.
            </p>
          </div>

          {/* Flexible Pricing Card */}
          <div className="bg-white rounded-xl p-6 text-black shadow-xl flex flex-col items-center text-center transition-all duration-300 lg:rotate-3 lg:translate-y-2 hover:rotate-0 hover:-translate-y-2 hover:shadow-2xl">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                <img
                  src="/images/homepage/dollar.gif"
                  alt="Flexible Pricing icon"
                  className="w-14 h-14 object-contain"
                />
              </div>
            </div>
            <h3 className="text-[#00418d] text-xl font-bold mb-3">
              Flexible Pricing
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              Our pricing model is designed to scale with your needs. Pay only
              for what you use with our credit-based system. Larger
              organizations can benefit from our Enterprise plan with unlimited
              testing and custom features.
            </p>
          </div>
        </div>

        <div className="text-center relative z-20 pt-2">
          <h3 className="text-2xl font-bold mb-3">
            Join the Talent Revolution
          </h3>
          <p className="max-w-2xl mx-auto mb-6 text-sm sm:text-base text-white/95">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-semibold hover:bg-[#e8c130] transition-all shadow-md"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
