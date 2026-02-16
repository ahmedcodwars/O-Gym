"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useState } from "react";
import { IoClose } from "react-icons/io5";
import { LuAlignRight } from "react-icons/lu";
import { useTranslations, useLocale } from "next-intl";

const Navbar = () => {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const navLinks = [
    { href: "/", label: t("nav.home") },
    { href: "/pricing", label: t("nav.pricing") },
    { href: "/trainers", label: t("nav.trainers") },
    { href: "/contact", label: t("nav.contact") },
  ];

  const switchLocale = () => {
    const newLocale = locale === "en" ? "ar" : "en";
    router.replace(pathname, { locale: newLocale });
  };
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-zinc-800">
      <div className="container mx-auto flex h-21 items-center justify-between px-4 py-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 " dir="ltr">
          <div className="w-10 h-10 bg-[#bf00ff] rounded-md flex items-center justify-center">
            <span className="text-white font-bold text-xl">{t("logo.o")}</span>
          </div>
          <span className="text-xl font-bold text-foreground">
            {t("logo.gym")}
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden lg:block">
          <ul className="flex items-center gap-6 text-sm font-bold">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`transition hover:text-[#bf00ff] ${
                      isActive ? "text-[#bf00ff]" : "text-zinc-300"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-4 pt-4">
          <button
            onClick={switchLocale}
            className="hidden lg:inline-flex px-3 py-2 text-sm font-medium  bg-zinc-700 hover:text-[#bf00ff] cursor-pointer transition-all rounded-lg"
          >
            {locale === "en" ? "العربية" : "English"}
          </button>

          {/* Join Now Button */}
          <Link
            href="/contact"
            className="hidden lg:inline-flex rounded-xl bg-[#bf00ff] shadow-lg hover:shadow-xl px-5 py-2 text-sm font-bold text-white transition hover:opacity-90"
          >
            {t("hero.cta.join")}
          </Link>
        </div>
        {/* Mobile menu Button*/}
        <button
          className="lg:hidden p-2 rounded-lg bg-zinc-800 cursor-pointer"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label="Toggle menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <IoClose /> : <LuAlignRight />}
        </button>
      </div>
      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="container mx-auto lg:hidden overflow-hidden"
          >
            <div className="px-4 py-4 space-y-4 border-t border-zinc-800">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`transition hover:text-[#bf00ff] ${
                        isActive ? "text-[#bf00ff]" : "text-zinc-300"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
              <div className="flex items-center gap-4 pt-4">
                <button
                  onClick={switchLocale}
                  className="px-3 py-2 text-sm font-medium  bg-zinc-700 hover:text-[#bf00ff] cursor-pointer transition-all rounded-lg"
                >
                  {locale === "en" ? "العربية" : "English"}
                </button>
              </div>
              {/* Join Now Button */}
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="block lg:hidden w-full mx-auto rounded-md bg-[#bf00ff] text-[16px] text-center px-6 py-3 font-semibold text-white transition hover:opacity-90"
              >
                {t("hero.cta.join")}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
