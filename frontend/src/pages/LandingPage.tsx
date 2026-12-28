import Navbar from "../components/Layout/Navbar";

const features = [
  {
    number: "01",
    category: "ASSET MANAGEMENT",
    title: "Know what you're protecting.",
    description:
      "Register websites and applications you own or are authorized to assess. Keep assets organized and track their verification status.",
  },
  {
    number: "02",
    category: "WEB SECURITY ASSESSMENT",
    title: "Find weaknesses before they become problems.",
    description:
      "Evaluate security headers, HTTPS configuration, TLS certificates, cookie settings, and other important security indicators.",
  },
  {
    number: "03",
    category: "VULNERABILITY MANAGEMENT",
    title: "Turn findings into action.",
    description:
      "Review discovered weaknesses, understand their severity, track remediation progress, and maintain assessment history.",
  },
  {
    number: "04",
    category: "SECURITY MONITORING",
    title: "Pay attention to unusual activity.",
    description:
      "Collect and analyze security events from authorized applications, identify suspicious patterns, and generate alerts.",
  },
  {
    number: "05",
    category: "INCIDENT MANAGEMENT",
    title: "Keep investigations organized.",
    description:
      "Bring alerts into an incident workflow, document investigations, and track actions taken to resolve issues.",
  },
];

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F4F0E7] text-[#252821]">
      <Navbar />

      <main>
        {/* HOME SECTION */}
        <section
          id="home"
          className="mx-auto grid max-w-[1280px] items-center gap-16 px-6 py-20 md:grid-cols-2 md:px-12 md:py-28"
        >
          {/* Home introduction */}
          <div>
            <p className="mb-8 flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-[#B75C3F]">
              <span className="h-px w-8 bg-[#B75C3F]" />
              WEB SECURITY & MONITORING
            </p>

            <h1 className="max-w-2xl font-serif text-5xl leading-[1.08] tracking-[-0.04em] md:text-7xl">
              Security is not a checkbox.
              <span className="block text-[#B75C3F]">
                It's an ongoing process.
              </span>
            </h1>

            <p className="mt-8 max-w-lg text-base leading-8 text-[#66685F] md:text-lg">
              SecureScope is being built to bring authorized web security
              assessments, vulnerability tracking, and security monitoring
              into one organized workspace.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href="#features"
                className="inline-flex items-center gap-4 bg-[#293C32] px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-[#405648]"
              >
                Explore the platform
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href="#about"
                className="border-b border-[#252821] pb-1 text-sm font-medium text-[#252821] hover:text-[#B75C3F]"
              >
                Why SecureScope?
              </a>
            </div>

            <p className="mt-14 text-xs tracking-wide text-[#88887D]">
              BUILT AROUND AUTHORIZED SECURITY ASSESSMENTS
            </p>
          </div>

          {/* Illustrative assessment preview */}
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="absolute -right-3 -top-3 h-full w-full border border-[#B75C3F]/40" />

            <div className="relative bg-[#293C32] p-6 text-[#F4F0E7] shadow-xl md:p-9">
              <div className="flex items-center justify-between border-b border-white/20 pb-5">
                <div>
                  <p className="text-xs tracking-[0.15em] text-[#D9DFD1]/70">
                    SECURESCOPE
                  </p>
                  <h2 className="mt-2 font-serif text-2xl">
                    Assessment overview
                  </h2>
                </div>

                <span className="border border-white/30 px-3 py-1 text-[10px] tracking-wider text-[#D9DFD1]">
                  PREVIEW
                </span>
              </div>

              <div className="py-7">
                <p className="text-xs tracking-wider text-[#D9DFD1]/70">
                  EXAMPLE ASSET
                </p>

                <div className="mt-3 flex items-center justify-between gap-3">
                  <span className="font-serif text-xl">
                    example.com
                  </span>
                  <span className="text-xs text-[#D9DFD1]">
                    Authorized asset
                  </span>
                </div>
              </div>

              <div className="border-t border-white/20">
                {[
                  ["HTTP security headers", "Review"],
                  ["TLS certificate", "Review"],
                  ["Cookie configuration", "Review"],
                  ["HTTPS behavior", "Review"],
                ].map(([name, status], index) => (
                  <div
                    key={name}
                    className="flex items-center justify-between gap-3 border-b border-white/15 py-4"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-[#D9DFD1]/50">
                        0{index + 1}
                      </span>
                      <span className="text-sm text-[#F4F0E7]/90">
                        {name}
                      </span>
                    </div>

                    <span className="text-xs text-[#D9DFD1]">
                      {status}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-xs leading-6 text-[#D9DFD1]/60">
                Illustrative interface preview. Actual assessment results
                will be generated by the security engine.
              </p>
            </div>

            <p className="mt-5 text-right text-[10px] tracking-[0.18em] text-[#88887D]">
              FIG. 01 — ASSESSMENT CONCEPT
            </p>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section
          id="about"
          className="bg-[#B75C3F] px-6 py-24 text-[#F9F3E9] md:px-12 md:py-32"
        >
          <div className="mx-auto grid max-w-[1280px] gap-14 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#F9F3E9]/70">
                01 / THE REASON
              </p>

              <h2 className="mt-6 font-serif text-5xl leading-tight md:text-6xl">
                Why we are building SecureScope.
              </h2>
            </div>

            <div className="max-w-2xl md:pt-10">
              <p className="text-xl leading-9 md:text-2xl md:leading-10">
                Understanding security requires more than running a scan
                and looking at a score.
              </p>

              <p className="mt-7 text-base leading-8 text-[#F9F3E9]/85">
                Websites and applications can have different security
                weaknesses, configuration issues, and suspicious activity.
                When information is scattered across different tools,
                understanding what needs attention becomes harder.
              </p>

              <p className="mt-5 text-base leading-8 text-[#F9F3E9]/85">
                SecureScope aims to bring these activities into one place:
                assess authorized assets, organize security findings,
                monitor application events, and keep track of remediation.
              </p>

              <div className="mt-12 border-t border-[#F9F3E9]/40 pt-6">
                <p className="font-serif text-2xl italic">
                  Better visibility. More informed security decisions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section
          id="features"
          className="bg-[#F4F0E7] px-6 py-24 md:px-12 md:py-32"
        >
          <div className="mx-auto max-w-[1280px]">
            <div className="mb-16 grid gap-8 md:grid-cols-2 md:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#B75C3F]">
                  02 / WHAT IT OFFERS
                </p>

                <h2 className="mt-6 max-w-xl font-serif text-5xl leading-tight tracking-tight md:text-6xl">
                  Security work, brought together.
                </h2>
              </div>

              <p className="max-w-md text-base leading-8 text-[#66685F] md:justify-self-end">
                From understanding your assets to investigating security
                events, SecureScope is designed around the different
                stages of managing application security.
              </p>
            </div>

            <div className="border-t border-[#C9C6BC]">
              {features.map((feature) => (
                <article
                  key={feature.number}
                  className="grid gap-5 border-b border-[#C9C6BC] py-8 transition-colors hover:bg-[#D9DFD1]/40 md:grid-cols-[80px_1fr_1.5fr] md:items-start md:gap-8 md:py-10"
                >
                  <span className="font-serif text-2xl text-[#B75C3F]">
                    {feature.number}
                  </span>

                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.14em] text-[#88887D]">
                      {feature.category}
                    </p>

                    <h3 className="mt-3 font-serif text-2xl leading-snug md:text-3xl">
                      {feature.title}
                    </h3>
                  </div>

                  <p className="max-w-lg text-sm leading-7 text-[#66685F] md:justify-self-end">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#293C32] px-6 py-8 text-[#F4F0E7] md:px-12">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-4 md:flex-row md:items-center">
          <p className="font-serif text-xl">SecureScope</p>

          <p className="text-xs text-[#D9DFD1]/70">
            Authorized assessments. Informed security decisions.
          </p>

          <p className="text-xs text-[#D9DFD1]/70">
            © 2026 SecureScope
          </p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
