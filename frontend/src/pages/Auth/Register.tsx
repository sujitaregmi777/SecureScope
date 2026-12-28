
import { useState } from "react";

function Register() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen bg-[#F4F0E7] text-[#252821] px-6 md:px-16">

      {/* Header */}
      <header className="flex items-center justify-between py-7 border-b border-[#252821]/20">
        <a href="/" className="text-xl font-semibold tracking-tight">
          SecureScope<span className="text-[#B75C3F]">.</span>
        </a>

        <p className="text-xs tracking-[0.18em] uppercase text-[#252821]/60">
          Security Assessment Platform
        </p>
      </header>

      {/* Registration content */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-[1.1fr_0.9fr] gap-16 md:gap-24 py-20 md:py-28">

        {/* Editorial introduction */}
        <div className="flex flex-col justify-between">

          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#B75C3F] mb-8">
              Account Registration / 01
            </p>

            <h1 className="text-5xl md:text-7xl font-semibold tracking-[-0.06em] leading-[1.05] max-w-xl">
              Take control of your digital security.
            </h1>

            <p className="mt-8 max-w-md text-base leading-7 text-[#252821]/65">
              Create your SecureScope account and start managing
              your security assessments in one place.
            </p>
          </div>

          <div className="hidden md:block mt-20">
            <div className="w-16 h-px bg-[#B75C3F] mb-5" />
            <p className="text-xs tracking-[0.16em] uppercase text-[#252821]/50">
              Built for visibility. Designed for security.
            </p>
          </div>

        </div>

        {/* Registration form */}
        <div className="md:pt-12">

          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl font-medium tracking-tight">
              Create account
            </h2>

            <span className="text-xs text-[#252821]/45">
              STEP 01 — 01
            </span>
          </div>

          <form className="space-y-7">

            <div>
              <label className="block text-sm mb-3" htmlFor="email">
                Email address
              </label>

              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="w-full bg-transparent border-b border-[#252821]/35 py-3 outline-none focus:border-[#B75C3F] placeholder:text-[#252821]/30 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm mb-3" htmlFor="password">
                Password
              </label>

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                className="w-full bg-transparent border-b border-[#252821]/35 py-3 outline-none focus:border-[#B75C3F] placeholder:text-[#252821]/30 transition-colors"
              />

              <p className="text-xs text-[#252821]/45 mt-3">
                Use a strong password to protect your account.
              </p>
            </div>

            <div>
              <label className="block text-sm mb-3" htmlFor="confirmPassword">
                Confirm password
              </label>

              <input
                id="confirmPassword"
                type="password"
                placeholder="Enter your password again"
                className="w-full bg-transparent border-b border-[#252821]/35 py-3 outline-none focus:border-[#B75C3F] placeholder:text-[#252821]/30 transition-colors"
              />
            </div>

            <button
              type="button"
              className="w-full mt-5 bg-[#293C32] text-[#F4F0E7] py-4 text-sm tracking-wide hover:bg-[#B75C3F] transition-colors"
            >
              Create account
              <span className="ml-3">→</span>
            </button>

          </form>

          <p className="text-sm text-center mt-8 text-[#252821]/60">
            Already have an account?{" "}
            <a href="/auth/login" className="text-[#B75C3F] underline underline-offset-4">
              Sign in
            </a>
          </p>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#252821]/20 py-6 flex justify-between text-xs text-[#252821]/45">
        <span>© SecureScope 2026</span>
        <span>AUTHORIZED ACCESS ONLY</span>
      </footer>

    </main>
  );
}

export default Register;
