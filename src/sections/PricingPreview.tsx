import { useTranslations } from "next-intl";
// import { SectionTitle } from "@/components/ui/section-title";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { pricingPlans } from "@/data/pricing";
import { MotionWrapper } from "@/components/animations/MotionWrapper";
import { Card } from "@/components/ui/card";
import { MdOutlineDone } from "react-icons/md";
import { LuArrowRight } from "react-icons/lu";

export default function PricingPreview() {
  const t = useTranslations("pricing");

  return (
    <section className="py-20 lg:py-32 bg-zinc-950">
      <div className="flex items-center justify-center flex-col mb-10">
        <h2 className="text-3xl font-bold text-white mb-3">{t("title")}</h2>
        <p className="text-zinc-400 leading-relaxed">{t("subtitle")}</p>
      </div>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {pricingPlans.map((plan, index) => (
            <MotionWrapper key={plan.id} delay={index * 0.1}>
              <Card
                className={`p-6 lg:p-8 h-full flex flex-col ${plan.popular ? "relative border-[#bf00ff] border-2" : ""} hover:scale-105 transition-all duration-300`}
                featured={plan.popular}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-linear-to-r from-[#bf00ff] to-[#bf00ff] text-white text-xs font-bold px-4 py-1 rounded-full">
                      {t("popular")}
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {t(`plans.${plan.tier}.name`)}
                  </h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl lg:text-5xl font-bold text-white">
                      ${t(`plans.${plan.tier}.price`)}
                    </span>
                    <span className="text-zinc-500">{t("perMonth")}</span>
                  </div>
                </div>

                <div className="flex-1 mb-6">
                  <p className="text-sm font-medium text-zinc-500 mb-4">
                    {t("includes")}
                  </p>
                  <ul className="space-y-3">
                    {(t.raw(`plans.${plan.tier}.features`) as string[]).map(
                      (feature: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-3">
                          <MdOutlineDone className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                          <span className="text-zinc-400 text-sm">
                            {feature}
                          </span>
                        </li>
                      ),
                    )}
                  </ul>
                </div>

                <Link href="/contact">
                  <Button
                    variant={plan.popular ? "primary" : "outline"}
                    className={`w-full ${plan.popular ? "bg-[#bf00ff] text-white shadow-md  shadow-[#bf00ff]/60" : "text-[#bf00ff]"} hover:bg-[#bf00ff]/80 text-[#bf00ff] hover:text-white border-[#bf00ff] hover:scale-1.05 transition-all duration-300`}
                  >
                    {t("cta")}
                  </Button>
                </Link>
              </Card>
            </MotionWrapper>
          ))}
        </div>

        <MotionWrapper delay={0.4} className="text-center mt-10">
          <Link
            href="/pricing"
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
