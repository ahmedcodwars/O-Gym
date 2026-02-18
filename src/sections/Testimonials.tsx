"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { testimonials } from "@/data/testimonials";
import { Locale } from "@/types";

export function Testimonials() {
  const t = useTranslations("testimonials");
  const locale = useLocale() as Locale;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    direction: locale === "ar" ? "rtl" : "ltr",
  });

  useEffect(() => {
    if (!emblaApi) return;

    const autoplay = setInterval(() => {
      locale === "ar" ? emblaApi.scrollNext() : emblaApi.scrollPrev();
    }, 3000);

    return () => clearInterval(autoplay);
  }, [emblaApi, locale]);

  return (
    <section className="py-20 lg:py-32 bg-zinc-950 overflow-hidden">
      {/* Title */}
      <div className="flex items-center justify-center flex-col mb-10 text-center">
        <h2 className="text-3xl font-bold text-white mb-3">{t("title")}</h2>
        <p className="text-zinc-400">{t("subtitle")}</p>
      </div>

      {/* Slider */}
      <div className="container mx-auto px-4">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="min-w-[300px] md:min-w-[350px] lg:min-w-[400px]"
              >
                <div className="p-6 h-full flex flex-col border border-[#bf00ff]/20 rounded-2xl bg-zinc-900">
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg
                        key={i}
                        className={`w-5 h-5 ${
                          i < testimonial.rating
                            ? "text-yellow-400"
                            : "text-zinc-600"
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-zinc-400 flex-1 mb-6">
                    “{testimonial.content[locale]}”
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#bf00ff] flex items-center justify-center text-white font-bold">
                      {testimonial.name[locale].charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-white">
                        {testimonial.name[locale]}
                      </p>
                      <p className="text-sm text-zinc-500">
                        {testimonial.role[locale]}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
