import { ArrowDown, ArrowUpRight } from 'lucide-react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import { profile } from '../../data/profile';
import heroPortrait from '../../assets/images/asif-hero-transparent.png';

/**
 * Section 1: Personal Introduction — Hero on Warm Ivory (#F5F1E9).
 * Mobile (< lg) flows: Intro -> Portrait -> CTAs -> Social Channels.
 * Desktop (lg+) preserves the 7/5 side-by-side split layout.
 */
export default function HeroSection() {
  return (
    <section
      id="top"
      className="reveal-fade scroll-mt-20 border-b border-[#D8CFC1] bg-[#F5F1E9] pt-6 pb-9 sm:pt-8 sm:pb-14 lg:pt-10 lg:pb-16"
    >
      <Container>
        <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-0">
          {/* 1. Intro Label, Headline & Supporting Copy */}
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end">
            <p className="mb-2.5 text-[11px] font-semibold tracking-[0.10em] uppercase text-[#A66D4F] min-[360px]:tracking-[0.14em] sm:mb-4 sm:text-xs">
              {profile.hero.eyebrow}
            </p>

            <h1 className="font-editorial text-[29px] leading-[1.08] font-medium tracking-[-0.02em] text-[#252A2C] min-[360px]:text-[32px] sm:text-[48px] lg:text-[56px]">
              <span className="block">{profile.hero.headlineLines[0]}</span>
              <span className="mt-1 block">{profile.hero.headlineLines[1]}</span>
            </h1>

            <div className="mt-3 max-w-[34rem] space-y-2.5 text-[14.5px] leading-[1.58] text-[#4F5557] min-[390px]:text-[15px] min-[390px]:leading-[1.62] sm:mt-5 sm:space-y-3 sm:text-lg sm:leading-[1.7]">
              {profile.hero.subheadlineLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>

          {/* 2. Portrait (Centered below intro on mobile; right column on desktop) */}
          <div className="lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:self-center">
            <figure className="group mx-auto w-full max-w-[195px] min-[375px]:max-w-[210px] min-[410px]:max-w-[225px] sm:max-w-[340px] lg:ml-auto lg:max-w-[450px]">
              <img
                src={heroPortrait}
                alt="Asif AP, Entrepreneur and Founder of APCO Steels"
                width={724}
                height={995}
                className="mx-auto block h-auto w-full object-contain motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.015]"
              />
              <figcaption className="mt-2 hidden border-t border-[#D8CFC1]/80 pt-3 text-xs font-medium text-[#6B6E6C] lg:flex lg:items-center lg:justify-between">
                <span>{profile.hero.portraitCaption}</span>
                <span>{profile.location}</span>
              </figcaption>
            </figure>
          </div>

          {/* 3. CTA Buttons & Social Channels (Below portrait on mobile; under intro on desktop) */}
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:mt-8 lg:self-start">
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-start sm:gap-4">
              <Button
                href="#contact"
                variant="primary"
                className="whitespace-nowrap !px-3.5 !py-2.5 !text-[13px] sm:!px-6 sm:!py-3 sm:!text-sm"
              >
                Connect With Me
                <ArrowDown
                  className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </Button>
              <Button
                href={profile.company.website}
                variant="secondary"
                className="whitespace-nowrap !px-3.5 !py-2.5 !text-[13px] sm:!px-6 sm:!py-3 sm:!text-sm"
              >
                Visit {profile.company.name}
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Button>
            </div>

            <div className="mt-6 border-t border-[#D8CFC1] pt-4 sm:mt-7 sm:pt-5 lg:mt-10 lg:pt-6">
              <p className="mb-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6B6E6C]">
                My Social Channels
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 sm:gap-x-6">
                {profile.personalSocials.map((item) => (
                  <a
                    key={item.url}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[40px] items-center gap-1 py-1 text-sm font-medium text-[#252A2C] transition-colors duration-200 hover:text-[#A66D4F]"
                  >
                    <span>
                      {item.label} <span className="text-[#6B6E6C]">({item.handle})</span>
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#6B6E6C] motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:text-[#A66D4F]"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
