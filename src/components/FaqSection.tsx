import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/kstbcaData';
import { trackEvent } from '../utils/analytics';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    const next = openId === id ? '' : id;
    setOpenId(next);
    trackEvent('faq_toggle', { faqId: id, opened: Boolean(next) });
  };

  return (
    <section
      id="faqs"
      className="bg-[#FAF4E6] px-4 py-16 text-[#171311] sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#171311]/15 bg-white/80 px-4 py-1 text-[10px] font-bold tracking-[0.16em] text-[#5A5147] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#DD1110]" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>

          <h2 className="mt-4 font-display text-4xl leading-none font-extrabold tracking-tight text-[#171311] uppercase sm:text-5xl">
            PLAYER &amp; PARENT <span className="text-[#DD1110]">FAQS</span>
          </h2>

          <p className="mt-3 text-sm text-[#5A5147]">
            Clear answers on eligibility, selection categories, locations, and
            next steps.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-xl border border-[#171311]/10 bg-white shadow-xs transition-shadow hover:shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-base font-extrabold tracking-wide text-[#171311] uppercase sm:text-lg">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#DD1110] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-[#171311]/6 px-5 pt-3 pb-4 text-sm leading-relaxed text-[#5A5147]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
