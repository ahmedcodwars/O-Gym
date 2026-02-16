"use client";

import { useTranslations } from "next-intl";
import { AnimatedText } from "@/components/animations/AnimatedText";
import { MotionWrapper } from "@/components/animations/MotionWrapper";

import { getWhatsAppLink } from "@/lib/utils";
import { ImWhatsapp } from "react-icons/im";
import { HiOutlineChevronDoubleDown } from "react-icons/hi";
import { useLocale } from "next-intl";
import { Button } from "../components/ui/button";
import { Link } from "@/i18n/navigation";

export default function Hero() {
  const t = useTranslations("hero");
  const locale = useLocale();
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-zinc-950 pt-20">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-linear-to-br from-orange-500/5 to-red-500/5 z-0" />

      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-500/5 rounded-full blur-5xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-red-500/5 rounded-full blur-5xl" />
      </div>

      <div className="px-4 z-10 max-w-4xl text-center">
        {/* Subtitle */}
        <MotionWrapper delay={0.1}>
          <span className="inline-block px-4 py-2 bg-orange-500/10 text-orange-400 rounded-full text-sm font-semibold mb-6">
            {t("subtitle")}
          </span>
        </MotionWrapper>

        {/* Main Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          <AnimatedText
            text={t("title")}
            animation="words"
            delay={0.3}
            staggerDelay={0.1}
          />
        </h1>

        {/* Description */}
        <MotionWrapper delay={0.6}>
          <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            {t("description")}
          </p>
        </MotionWrapper>

        {/* CTA Buttons */}
        <MotionWrapper
          delay={0.8}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button className="bg-[#bf00ff] rounded-lg hover:opacity-90 text-white text-lg text-center font-bold h-16 cursor-pointer">
            <Link href={"/pricing"}>{t("cta.join")}</Link>
          </Button>
          <Button
            size="lg"
            className="bg-green-500 hover:bg-green-600 text-white text-lg text-center font-bold h-16 cursor-pointer"
            onClick={() =>
              window.open(
                getWhatsAppLink("201283059141", "Hello! I want to join O Gym."),
                "_blank",
              )
            }
          >
            <ImWhatsapp className="w-5 h-5 mr-2 ml-2" />
            {t("cta.whatsapp")}
          </Button>
        </MotionWrapper>

        {/* Stats */}
        <MotionWrapper
          delay={1}
          className="grid grid-cols-3 gap-8 mt-16 max-w-lg mx-auto"
        >
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-orange-500">
              500+
            </div>
            <div className="text-sm text-zinc-400">Active Members</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-orange-500">
              20+
            </div>
            <div className="text-sm text-zinc-400">Expert Trainers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-orange-500">
              24/7
            </div>
            <div className="text-sm text-zinc-400">Open Hours</div>
          </div>
        </MotionWrapper>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 animate-bounce">
        <HiOutlineChevronDoubleDown className="w-6 h-6 text-zinc-400" />
      </div>
    </section>
  );
}
