"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CiLocationOn } from "react-icons/ci";
import { TbPhoneCall } from "react-icons/tb";
import { HiOutlineMail } from "react-icons/hi";
import { IoMdTime } from "react-icons/io";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { ImWhatsapp } from "react-icons/im";
import { useLocale } from "next-intl";

const Footer = () => {
  const t = useTranslations();
  const currentYear = new Date().getFullYear();
  const locale = useLocale();
  const quickLinks = [
    { href: "/", label: t("nav.home") },
    { href: "/pricing", label: t("nav.pricing") },
    { href: "/trainers", label: t("nav.trainers") },
    { href: "/contact", label: t("nav.contact") },
  ];

  return (
    <footer className=" mt-80px bg-zinc-950 text-white py-16">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
        {/* logo */}
        <div className="lg:col-span-1">
          <div
            className={`flex items-center justify-${locale === "ar" ? "end" : "start"} gap-2 mb-4 text-start`}
            dir="ltr"
          >
            <div className="w-10 h-10 bg-[#bf00ff] rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">O</span>
            </div>
            <span className="text-xl font-bold">Gym</span>
          </div>
          <p className="text-zinc-400 text-sm leading-relaxed">
            {t("footer.description")}
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-4">{t("footer.quickLinks")}</h4>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-zinc-400 hover:text-[#bf00ff] transition-colors text-sm"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold mb-4">{t("footer.contactUs")}</h4>
          <ul className="space-y-2 text-zinc-400 text-sm">
            <li className="flex items-start gap-2">
              <CiLocationOn className="w-6 h-6 shrink-0" />
              <span>{t("contact.info.address")}</span>
            </li>
            <li className="flex items-center gap-2">
              <TbPhoneCall className="w-6 h-6 shrink-0" />
              <span>{t("contact.info.phone")}</span>
            </li>
            <li className="flex items-center gap-2">
              <HiOutlineMail className="w-6 h-6 shrink-0" />
              <span>{t("contact.info.email")}</span>
            </li>
            <li className="flex items-center gap-2">
              <IoMdTime className="w-6 h-6 shrink-0" />
              <span>{t("contact.info.hours")}</span>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="font-semibold mb-4">{t("footer.followUs")}</h4>
          <div className="flex gap-4">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-zinc-800 hover:bg-[#bf00ff] flex items-center justify-center transition-colors"
              aria-label="Facebook"
            >
              <FaFacebook className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-zinc-800 hover:bg-[#bf00ff] flex items-center justify-center transition-colors"
              aria-label="Instagram"
            >
              <FaInstagram className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-zinc-800 hover:bg-[#bf00ff] flex items-center justify-center transition-colors"
              aria-label="Instagram"
            >
              <ImWhatsapp className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-12 pt-8 border-t border-zinc-800 text-center text-zinc-400 text-sm">
        © {currentYear} O Gym. {t("footer.rights")}
      </div>
    </footer>
  );
};

export default Footer;
