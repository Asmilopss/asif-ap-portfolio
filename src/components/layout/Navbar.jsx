import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import { profile } from '../../data/profile';

const NAV_ITEMS = [
  { label: 'Home', href: '#top' },
  { label: 'APCO Steels', href: '#apco-steels' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);
  const toggleButtonRef = useRef(null);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    function handlePointerDown(event) {
      const target = event.target;
      if (
        dropdownRef.current?.contains(target) ||
        toggleButtonRef.current?.contains(target)
      ) {
        return;
      }
      setMobileOpen(false);
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    }

    function handleResize() {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileOpen]);

  return (
            <>
              <header className="sticky top-0 z-40 border-b border-[#D8CFC1] bg-[#F5F1E9]/92 backdrop-blur-md">
                <Container>
                  <div className="flex h-16 items-center justify-between md:h-[72px]">
                    <a
                      href="#top"
                      onClick={() => setMobileOpen(false)}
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
                ref={toggleButtonRef}
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-menu"
                className="inline-flex h-11 w-11 touch-manipulation items-center justify-center rounded-full text-[#252A2C] transition-colors hover:bg-[#E9E1D5] md:hidden focus-visible:outline-2 focus-visible:outline-[#A66D4F]"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
        </Container>
      </header>

  {/* Compact Floating Mobile Dropdown */ }
  <div
    ref={dropdownRef}
    id="mobile-nav-menu"
    aria-hidden={!mobileOpen}
    className={`fixed top-[72px] right-5 z-50 w-[min(14.5rem,calc(100vw-2.5rem))] origin-top-right rounded-2xl border border-[#D8CFC1] bg-[#FAF7F1]/95 p-2 shadow-[0_14px_34px_rgba(37,42,44,0.12)] backdrop-blur-md transition-all duration-200 ease-out motion-reduce:transition-none sm:right-8 md:hidden ${mobileOpen
        ? 'pointer-events-auto visible translate-y-0 scale-100 opacity-100'
        : 'pointer-events-none invisible -translate-y-2 scale-[0.98] opacity-0'
      }`}
  >
    <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
      {[...NAV_ITEMS, { label: 'Contact', href: '#contact' }].map((item) => (
        <a
          key={item.href}
          href={item.href}
          tabIndex={mobileOpen ? 0 : -1}
          onClick={() => setMobileOpen(false)}
          className="flex min-h-[44px] touch-manipulation items-center rounded-xl px-4 py-2.5 text-[15px] font-medium text-[#252A2C] transition-colors duration-150 hover:bg-[#E9E1D5]/75 hover:text-[#A66D4F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A66D4F]"
        >
          {item.label}
        </a>
      ))}
    </nav>
  </div>
    </>
  );
}
