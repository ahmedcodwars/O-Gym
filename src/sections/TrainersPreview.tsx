"use client";

import { useTranslations, useLocale } from "next-intl";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MotionWrapper } from "@/components/animations/MotionWrapper";
import { Link } from "@/i18n/navigation";

import { Locale } from "@/types";
import { trainers } from "@/data/trainers";
import { LuArrowRight } from "react-icons/lu";

export function TrainersPreview() {
  const t = useTranslations("trainers");
  const locale = useLocale() as Locale;

  const previewTrainers = trainers.slice(0, 3);

  return (
    <section className="py-20 lg:py-32 bg-zinc-900">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center flex-col mb-10">
          <h2 className="text-3xl font-bold text-white mb-3">{t("title")}</h2>
          <p className="text-zinc-400 leading-relaxed">{t("subtitle")}</p>
        </div>

        <div className="w-[350px] p-5 mx-auto ">
          {previewTrainers.map((trainer, index) => (
            <MotionWrapper key={trainer.id} delay={index * 0.1}>
              <Card className="overflow-hidden h-full border-[#bf00ff] border-2 hover:scale-1.1 transition-all duration-300">
                {/* Image Placeholder */}
                <div className="h-64 bg-linear-to-br from-zinc-700 to-zinc-800 flex items-center justify-center">
                  <img
                    src={trainer.image}
                    className="w-24 h-24 rounded-full flex items-center justify-center font-bold"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-1">
                    {trainer.name[locale]}
                  </h3>
                  <p className="text-[#bf00ff] font-medium mb-3">
                    {trainer.role[locale]}
                  </p>
                  <p className="text-sm text-zinc-400 mb-4">
                    {trainer.experience} {t("experience")}
                  </p>

                  <div className="mb-4">
                    <p className="text-sm font-medium text-zinc-500 mb-2">
                      {t("specialties")}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {trainer.specialties[locale]
                        .slice(0, 3)
                        .map((specialty, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 text-xs bg-zinc-800 text-zinc-400 rounded-full"
                          >
                            {specialty}
                          </span>
                        ))}
                    </div>
                  </div>

                  <Link href="/contact">
                    <Button
                      variant="outline"
                      className={`w-full text-[#bf00ff] hover:bg-[#bf00ff]/80 hover:text-white border-[#bf00ff] hover:scale-1.05 transition-all duration-300`}
                    >
                      {t("bookSession")}
                    </Button>
                  </Link>
                </div>
              </Card>
            </MotionWrapper>
          ))}
        </div>

        <MotionWrapper delay={0.4} className="text-center mt-10">
          <Link
            href="/trainers"
            className="text-[#bf00ff] hover:text-[#bf00ff]/80 transition-all duration-300 font-medium inline-flex items-center gap-2"
          >
            {t("viewAll")}
            <LuArrowRight className="w-4 h-4" />
          </Link>
        </MotionWrapper>
      </div>
    </section>
  );
}
