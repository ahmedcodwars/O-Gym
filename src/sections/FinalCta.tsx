"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { MotionWrapper } from "@/components/animations/MotionWrapper";
import { AnimatedText } from "@/components/animations/AnimatedText";
import { Link } from "@/i18n/navigation";

export function FinalCTA() {
  const t = useTranslations("cta");

  return (
    <section className="py-20 lg:py-32 bg-linear-to-br from-primary to-purple-800 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute z-0 inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            <AnimatedText text={t("title")} animation="words" />
          </h2>

          <MotionWrapper delay={0.3}>
            <p className="text-white/90 text-lg mb-8">{t("subtitle")}</p>
          </MotionWrapper>

          <MotionWrapper delay={0.5}>
            <Link href="/contact">
              <Button
                variant="secondary"
                size="lg"
                className="bg-white text-primary hover:bg-zinc-100"
              >
                {t("button")}
              </Button>
            </Link>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}
