"use client";

import { Container } from "@/components/common/Container";
import { motion, useReducedMotion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

export const Hero = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden pt-16 pb-14 sm:pt-20 sm:pb-16">
      <div className="topo-veil topo-veil-hero" />
      <Container className="relative">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease }}
            className="hero-kicker text-orange-600"
          >
            Hey, I&apos;m
          </motion.p>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.05, ease }}
            className="hero-name mt-3 text-[13.2vw] text-ink sm:mt-4 sm:text-[5.85rem] md:text-[6.5rem]"
          >
            Reché Soares
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease }}
            className="hero-dek mt-5 max-w-[19.5rem] text-ink/70 sm:mt-6 sm:max-w-[36rem]"
          >
            <span className="block sm:inline">
              I&apos;m a full-stack developer
            </span>{" "}
            <span className="block sm:inline">
              with 5 years of experience
            </span>{" "}
            <span className="block">
              building software that has to hold up.
            </span>
          </motion.p>
        </div>
      </Container>
    </section>
  );
};
