"use client";

import { Socials } from "@/constants";
import Image from "next/image";
import { motion } from "framer-motion";
import InteractiveTilt from "../sub/InteractiveTilt";

const Navbar = () => {
  return (
    <div className="fixed inset-x-0 top-0 z-50 box-border px-2 pt-2 sm:px-3 sm:pt-3 md:px-6">
      <div className="section-shell glass-panel pulse-border flex h-[64px] items-center justify-between gap-2 rounded-full px-3 sm:h-[68px] sm:px-4 md:px-6">
        <a
          href="#about-me"
          className="flex h-auto min-w-0 flex-row items-center gap-2 sm:gap-3"
        >
          <InteractiveTilt className="rounded-full">
            <Image
              src="/NavLogo.png"
              alt="logo"
              width={52}
              height={52}
              className="h-10 w-10 cursor-pointer rounded-full border border-white/10 bg-white/5 p-1 sm:h-[52px] sm:w-[52px]"
            />
          </InteractiveTilt>

          <span className="font-display hidden bg-gradient-to-r from-cyan-100 via-white to-orange-200 bg-clip-text text-sm font-semibold uppercase tracking-[0.3em] text-transparent md:block">
            Anas Ahmed
          </span>
        </a>

        <div className="hidden h-full flex-1 items-center justify-center px-4 md:flex">
          <div className="flex h-auto w-full max-w-[540px] items-center justify-between rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-200 backdrop-blur-md">
            <a href="#about-me" className="cursor-pointer transition hover:text-cyan-200">
              About me
            </a>
            <a href="#skills" className="cursor-pointer transition hover:text-cyan-200">
              Skills
            </a>
            <a href="#projects" className="cursor-pointer transition hover:text-cyan-200">
              Projects
            </a>
          </div>
        </div>

        <div className="flex shrink-0 flex-row gap-1 sm:gap-2 md:gap-3">
          {Socials.map((social) => (
            <motion.a
              key={social.name}
              href={social.link}
              target="_blank"
              rel="noreferrer"
              aria-label={social.name}
              whileHover={{ y: -4, scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              className="glass-panel hover-lift rounded-full p-2 sm:p-2.5 md:p-3"
            >
              <Image
                src={social.src}
                alt={social.name}
                width={20}
                height={20}
                className="h-4 w-4 sm:h-5 sm:w-5"
              />
            </motion.a>
          ))}
        </div>
      </div>

      <div className="section-shell mt-2 md:hidden">
        <div className="glass-panel flex items-center justify-center gap-2 rounded-full px-3 py-2 text-xs uppercase tracking-[0.2em] text-slate-300">
          <a href="#about-me" className="rounded-full px-3 py-2 transition hover:bg-white/5">
            About
          </a>
          <a href="#skills" className="rounded-full px-3 py-2 transition hover:bg-white/5">
            Skills
          </a>
          <a href="#projects" className="rounded-full px-3 py-2 transition hover:bg-white/5">
            Projects
          </a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
