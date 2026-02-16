"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { MotionWrapper } from "@/components/animations/MotionWrapper";
import { features } from "@/data/features";
import { LuDumbbell } from "react-icons/lu";
import { FaLayerGroup, FaRegHeart, FaUsers } from "react-icons/fa";
import { IoMdTime } from "react-icons/io";
import { MdSecurity } from "react-icons/md";

const iconMap: Record<string, React.ReactNode> = {
  dumbbell: <LuDumbbell className="w-8 h-8" />,
  users: <FaUsers className="w-8 h-8" />,
  calendar: <FaLayerGroup className="w-8 h-8" />,
  clock: <IoMdTime className="w-8 h-8" />,
  apple: <MdSecurity className="w-8 h-8" />,
  heart: <FaRegHeart className="w-8 h-8" />,
};

export function Features() {
  const t = useTranslations("features");

  return (
    <section className="py-10 lg:py-32 bg-zinc-900">
      <div className="container mx-auto">
        <div className="flex items-center justify-center flex-col mb-10">
          <h2 className="text-3xl font-bold text-white mb-3">{t("title")}</h2>
          <p className="text-zinc-400 leading-relaxed">{t("subtitle")}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 p-4">
          {features.map((feature, index) => (
            <MotionWrapper key={feature.id} delay={index * 0.1}>
              <Card className="p-6 lg:p-8 h-full bg-zinc-800/50 border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer">
                <div className="w-14 h-14 rounded-xl bg-linear-to-br bg-[#bf00ff] flex items-center justify-center text-white mb-5">
                  {iconMap[feature.icon]}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {t(`items.${feature.translationKey}.title`)}
                </h3>
                <p className="text-zinc-400 leading-relaxed">
                  {t(`items.${feature.translationKey}.description`)}
                </p>
              </Card>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
