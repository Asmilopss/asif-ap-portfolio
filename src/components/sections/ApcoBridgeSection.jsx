import { ArrowUpRight } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';
import { profile } from '../../data/profile';
import apcoSteelsReveal from '../../assets/images/apco-steels-reveal.jpg';

/**
 * Section 2: Founder of APCO Steels on Soft Sand (#E9E1D5).
 * Mobile (< lg) stacks: Text -> Logo-Unveiling Photograph -> Visit APCO Steels CTA.
 * Desktop (lg+) preserves the 7/5 side-by-side split layout.
 */
export default function ApcoBridgeSection() {
  const { apcoSection, company } = profile;

  return (
    <section
      id="apco-steels"
      className="scroll-mt-16 border-b border-[#D8CFC1] bg-[#E9E1D5] py-10 text-[#252A2C] sm:py-14 md:scroll-mt-[72px] lg:py-16"
    >
      <Container>
        <Reveal>
              <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-0">
                {/* 1. Label, Heading & Existing Introduction */}
                <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end">
                  <SectionHeader
                    eyebrow={apcoSection.eyebrow}
                    title={apcoSection.heading}
                  />

                  <p className="mt-4 max-w-xl text-[15px] leading-[1.7] text-[#4F5557] sm:mt-5 sm:text-[17px] sm:leading-[1.75]">
                    {apcoSection.description}
                  </p>
                </div>

                  {/* 2. Logo-Unveiling Photograph (Directly above CTA on mobile; right column on desktop) */}
                  <div className="lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:self-center">
                    <figure className="group mx-auto w-full max-w-[340px] sm:max-w-[400px] lg:ml-auto lg:max-w-[440px]">
                      <div className="overflow-hidden rounded-[10px] border border-[#D8CFC1] bg-[#FAF7F1] p-2.5">
                        <div className="overflow-hidden rounded-[6px]">
                          <img
                            src={apcoSteelsReveal}
                            alt="Asif AP alongside Malayalam actor Innocent during the official APCO Steels logo unveiling"
                            width={473}
                            height={646}
                            loading="lazy"
                            className="block h-auto w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.02]"
                          />
                        </div>
                      </div>
                      <figcaption className="mt-3 text-xs leading-relaxed text-[#6B6E6C]">
                        {apcoSection.photoCaption}
                      </figcaption>
                    </figure>
                  </div>

                  {/* 3. Company Website CTA (Below photograph on mobile; below description on desktop) */}
                  <div className="flex justify-center sm:justify-start lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:mt-7 lg:self-start">
                    <Button
                      href={company.website}
                      variant="primary"
                      className="w-full max-w-[340px] sm:w-auto sm:max-w-none"
                    >
                      Visit APCO Steels
                      <ArrowUpRight
                        className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Button>
                  </div>
                </div>
              </Reveal>
            </Container>
          </section>
          );
}
