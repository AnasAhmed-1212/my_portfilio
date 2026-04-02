"use client";

import { Socials } from "@/constants";
import Image from "next/image";
import { motion } from "framer-motion";
import InteractiveTilt from "../sub/InteractiveTilt";

const Footer = () => {
  return (
    <footer className="section-shell pb-10 pt-10 text-gray-200">
      <InteractiveTilt className="rounded-[34px]">
        <div className="glass-panel rounded-[28px] px-5 py-8 md:rounded-[34px] md:px-8 md:py-10">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center gap-8">
            <div className="grid w-full gap-8 md:grid-cols-3">
              <div>
                <div className="text-[16px] font-bold text-white">Navigation</div>
                <div className="mt-4 space-y-3 text-[15px] text-gray-300">
                  <p>About me</p>
                  <p>Skills</p>
                  <p>Projects</p>
                </div>
              </div>

              <div>
                <div className="text-[16px] font-bold text-white">Social Media</div>
                <div className="mt-4 flex flex-wrap gap-3">
                  {Socials.map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.link}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-white/10 bg-white/5 p-3 transition hover:bg-white/10"
                      aria-label={social.name}
                      whileHover={{ y: -4, scale: 1.05 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Image
                        src={social.src}
                        alt={social.name}
                        width={20}
                        height={20}
                      />
                    </motion.a>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[16px] font-bold text-white">About</div>
                <div className="mt-4 space-y-3 text-[15px] text-gray-300">
                  <p>Available for freelance and collaboration work.</p>
                  <p>Building polished full-stack and interactive web experiences.</p>
                  <p>anasahmed@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="flex w-full flex-col items-center gap-3 border-t border-white/10 pt-6 text-center text-[14px] text-gray-400 md:flex-row md:justify-between md:text-[15px]">
              <p>&copy; Anas Ahmed 2026. All rights reserved.</p>
              <p className="uppercase tracking-[0.25em] text-slate-400">
                Crafted for motion and depth
              </p>
            </div>
          </div>
        </div>
      </InteractiveTilt>
    </footer>
  );
};

export default Footer;
