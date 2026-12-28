import { useEffect, useState } from "react";

const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");

  useEffect(() => {
    const updateActiveOnScroll = () => {
      const scrollPos = window.scrollY + 140; // accounts for sticky navbar height

      const aboutEl = document.getElementById("about");
      const featuresEl = document.getElementById("features");

      if (featuresEl && scrollPos >= featuresEl.offsetTop) {
        setActiveHref("#features");
      } else if (aboutEl && scrollPos >= aboutEl.offsetTop) {
        setActiveHref("#about");
      } else {
        setActiveHref("#home");
      }
    };

    updateActiveOnScroll();
    window.addEventListener("scroll", updateActiveOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveOnScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setActiveHref(href);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#deddd7] bg-[#F4F0E7]/95 backdrop-blur-sm">
      <nav
        className="relative mx-auto flex min-h-20.5 max-w-[1280px] items-center justify-between px-6 md:px-12"
        aria-label="Main navigation"
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={() => handleNavClick("#home")}
          className="flex shrink-0 items-center gap-3 text-[#242720] no-underline"
        >
          <span className="grid h-9 w-9 place-items-center bg-[#303a32] font-serif text-xl text-white">
            S
          </span>

          <span className="font-serif text-[21px] font-semibold tracking-tight">
            SecureScope
          </span>
        </a>

        {/* Navigation links */}
        <div
          className={`
            absolute left-0 right-0 top-full z-20
            flex-col gap-6 border-b border-[#deddd7]
            bg-[#f8f7f4] p-6
            md:static md:ml-14 md:mr-auto md:flex
            md:flex-row md:items-center md:gap-8
            md:border-0 md:bg-transparent md:p-0
            ${menuOpen ? "flex" : "hidden md:flex"}
          `}
        >
          {navigationLinks.map((link) => {
            const isActive = activeHref === link.href;

            return (
              <a
                key={link.label}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                aria-current={isActive ? "page" : undefined}
                className={`border-b-2 pb-1 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-[#242720] text-[#242720]"
                    : "border-transparent text-[#66685f] hover:text-[#242720]"
                }`}
              >
                {link.label}
              </a>
            );
          })}

          {/* Mobile account actions */}
          <div className="flex items-center gap-5 border-t border-[#deddd7] pt-5 md:hidden">
            <a
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-[#66685f]"
            >
              Log in
            </a>

            <a
              href="/register"
              onClick={() => setMenuOpen(false)}
              className="bg-[#303a32] px-4 py-3 text-sm font-medium text-white"
            >
              Get started ↗
            </a>
          </div>
        </div>

        {/* Desktop account actions */}
        <div className="hidden items-center gap-7 md:flex">
          <a
            href="/login"
            className="text-sm font-medium text-[#66685f] transition-colors hover:text-[#242720]"
          >
            Log in
          </a>

          <a
            href="/register"
            className="inline-flex items-center gap-3 bg-[#303a32] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#465448]"
          >
            Get started <span aria-hidden="true">↗</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-[6px] border border-[#deddd7] md:hidden"
        >
          <span className="h-[1.5px] w-[17px] bg-[#303a32]" />
          <span className="h-[1.5px] w-[17px] bg-[#303a32]" />
        </button>
      </nav>
    </header>
  );
}

export default Navbar;