import {
  ArrowUpRight,
  Facebook,
  Instagram,
  MessageCircle,
  Phone,
  Youtube,
} from 'lucide-react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';
import { profile } from '../../data/profile';

const SOCIAL_ICONS = {
  Instagram,
  YouTube: Youtube,
  Facebook,
};

/**
 * Section 3: Open editorial Contact section on Warm Ivory (#F5F1E9)
 * with primary WhatsApp action, direct Phone call, and compact social links.
 */
export default function ContactSection() {
  const { contactSection, contact, personalSocials } = profile;

  return (
    <section
      id="contact"
      className="scroll-mt-16 bg-[#F5F1E9] py-14 sm:py-16 md:scroll-mt-[72px] lg:py-20"
    >
      <Container>
        <Reveal>
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
                  {/* Left: Personal Invitation */}
                  <div className="lg:col-span-5">
                    <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#A66D4F] sm:text-xs">
                      {contactSection.eyebrow}
                    </p>
                    <h2 className="mt-3 font-editorial text-[32px] leading-[1.12] font-medium tracking-[-0.015em] text-[#252A2C] sm:text-[38px] lg:text-[42px]">
                      {contactSection.heading}
                    </h2>
                    <p className="mt-4 max-w-md text-base leading-[1.7] text-[#4F5557] sm:text-[17px]">
                      {contactSection.description}
                    </p>
                  </div>

                  {/* Right: Direct Contact + Compact Social Links */}
                  <div className="border-t border-[#D8CFC1] pt-8 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
                    {/* Direct Contact Area (WhatsApp primary, Phone secondary) */}
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6B6E6C]">
                        Direct Contact
                      </p>
                      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                        <Button
                          href={contact.whatsappUrl}
                          variant="primary"
                          className="w-full justify-between sm:w-auto sm:justify-center"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>WhatsApp</span>
                            <span className="text-xs font-normal text-[#E9E1D5]">
                              · {contact.phoneDisplay}
                            </span>
                          </span>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </Button>

                        <Button
                          href={contact.phoneHref}
                          variant="secondary"
                          className="w-full justify-between sm:w-auto sm:justify-center"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <Phone className="h-4 w-4 shrink-0 text-[#A66D4F]" aria-hidden="true" />
                            <span>Phone</span>
                            <span className="text-xs font-normal text-[#4F5557]">
                              · {contact.phoneDisplay}
                            </span>
                          </span>
                        </Button>
                      </div>
                    </div>

                          {/* Compact Social Media Area */ }
                          < div className = "mt-8 border-t border-[#D8CFC1] pt-7" >
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6B6E6C]">
                  {contactSection.socialHeading}
                </p>

                <ul className="mt-4 flex flex-wrap items-center gap-x-7 gap-y-3">
                  {personalSocials.map((item) => {
                    const Icon = SOCIAL_ICONS[item.label] || ArrowUpRight;
                    return (
                      <li key={item.url}>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex min-h-[44px] touch-manipulation items-center gap-2.5 text-sm font-medium text-[#252A2C] transition-all duration-200 ease-out motion-safe:hover:-translate-y-0.5 hover:text-[#A66D4F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A66D4F]"
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D8CFC1] bg-[#E9E1D5]/70 text-[#252A2C] transition-colors duration-200 group-hover:border-[#A66D4F] group-hover:bg-[#A66D4F] group-hover:text-[#F5F1E9]">
                            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span>
                            {item.label}{' '}
                            <span className="font-normal text-[#6B6E6C] transition-colors group-hover:text-[#A66D4F]">
                              {item.label === 'Facebook' ? `· ${item.handle}` : item.handle}
                            </span>
                          </span>
                        </a>
                      </li>
                    );
                  })}
                  </ul>
                </div>
              </div>
            </div>
        </Reveal>
      </Container>
    </section>
  );
}
