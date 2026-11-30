import { ArrowUpRight } from 'lucide-react';
import Container from '../ui/Container';
import { profile } from '../../data/profile';

/**
 * Minimal Deep Charcoal footer with name, copyright notice, and link to APCO Steels.
 */
export default function Footer() {
  return (
          <footer className="border-t border-[#383E40] bg-[#252A2C] text-[#F5F1E9]">
            <Container className="py-8 sm:py-10">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <a
                    href="#top"
                    className="font-editorial text-xl font-medium tracking-[-0.02em] transition-colors hover:text-[#E9E1D5]"
                  >
                    {profile.name}
                  </a>
                  <span className="text-xs text-[#C5BEB3]">
                    &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
                  </span>
                </div>

          <a
            href={profile.company.website}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F1E9] transition-colors hover:text-[#E9E1D5]"
          >
            <span>APCO Steels</span>
            <ArrowUpRight
              className="h-4 w-4 text-[#D8A488] motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </Container>
    </footer>
  );
}
