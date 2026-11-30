import { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import { profile } from '../../data/profile';

const NAV_ITEMS = [
  { label: 'Home', href: '#top' },
  { label: 'APCO Steels', href: '#apco-steels' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#D8CFC1] bg-[#F5F1E9]/92 backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center justify-between md:h-[72px]">
          <a
            href="#top"
            className="flex items-baseline gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A66D4F]"
          >
            <span className="font-editorial text-[22px] font-medium tracking-[-0.02em] text-[#252A2C]">
              {profile.name}
            </span>
            <span className="hidden text-xs font-medium tracking-wider uppercase text-[#6B6E6C] sm:inline">
              · {profile.company.name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 text-sm font-medium text-[#4F5557] transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#A66D4F] after:transition-transform after:duration-200 hover:text-[#252A2C] hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A66D4F]"
              >
                {item.label}
              </a>
            ))}
            <Button href="#contact" variant="primary" className="!min-h-[40px] !px-5 !py-2">
              Contact
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#252A2C] transition-colors hover:bg-[#E9E1D5] md:hidden focus-visible:outline-2 focus-visible:outline-[#A66D4F]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto border-t border-[#D8CFC1] bg-[#F5F1E9] md:hidden">
          <Container className="flex h-full flex-col justify-between py-8">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              {[...NAV_ITEMS, { label: 'Contact', href: '#contact' }].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-[#D8CFC1] py-4 font-editorial text-2xl text-[#252A2C] transition-colors hover:text-[#A66D4F]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-8 border-t border-[#D8CFC1] pt-6">
              <p className="mb-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#A66D4F]">
                Official Company Website
              </p>
              <a
                href={profile.company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-base font-medium text-[#252A2C] transition-colors hover:text-[#A66D4F]"
              >
                Visit APCO Steels
                <ArrowUpRight
                  className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
