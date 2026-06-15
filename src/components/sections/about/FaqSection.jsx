"use client";

import TextAnimation from "@/components/ui/scroll-text";
import { motion } from "framer-motion";
import { leftVariant } from "@/lib/animation-variants";
import QuestionAccordion from "@/components/accordion/QuestionAccordion";

const FaqSection = () => {
  const faqs = [
    {
      question: "What is Crypto Data Live?",
      answer:
        "Crypto Data Live is a full service data, analytics and AI platform ushering in a new age of financial insights. We don’t do averages because it sacrifices accuracy. Our data is real-time and raw from source, so everyone from traders and quants, to individuals and institutions can plug in and up their game.",
    },
    {
      question: "How can I get started with Crypto Data Live?",
      answer:
        "Whether you’re an individual analyst, team of developers or international enterprise, we have a range of scalable price plans to suit your needs. And thanks to one-click onboarding combined with top tier customer support, getting started is quick and easy.",
    },
    {
      question: "What makes CDL data so special?",
      answer:
        "Most data is average, ours is accurate. CDL is bringing precision to decentralized data via real world data that’s delivered in real-time. We run multiple instances from various data centres spread across the world independently. And we constantly re-evaluate our analytics, sources and feeds, including oracles, web sockets, APIs and smart contracts.",
    },
    {
      question: "What will the analytics tell me?",
      answer:
        "Our analytics weaponise our AI Agents who wield them to empower you to make better and safer trades. Get alerts for price changes, discrepancies, tightening spreads, changes in price slippage curves, shifts in liquidity, and massive buy orders. These aren’t narrow data sets, we pull from various geo locations, and direct from regional order books. Our data is live where others have lag.",
      defaultState: true,
    },
    {
      question: "How do I use CDL’s AI Agents?",
      answer:
        "Crypto Data Live AI Agents are your on-chain portfolio assistant. Going beyond just price predictions, our agents work 24-7, 365, to find hidden opportunities and flag warnings in the market so you never miss a move.",
    },
  ];

  return (
    <div className="flex items-center justify-center">
      <div className="flex w-full max-w-7xl flex-col gap-5 border-t border-white/30 px-5 py-20">
        <motion.span
          initial="hide"
          whileInView="show"
          exit="show"
          variants={leftVariant(0)}
          className="text-[40px] font-neue font-bold"
        >
          FAQs
        </motion.span>
        <motion.span
          initial="hide"
          whileInView="show"
          exit="show"
          variants={leftVariant(0)}
          className="max-w-[510px] text-white/50"
        >
          Unlock the Information You Seek, Dive into Our Comprehensive
          Compilation of Frequently Asked Questions to Discover More about
          Crypto Data Live.
        </motion.span>
        {faqs.map((faq, index) => (
          <QuestionAccordion
            key={index}
            question={faq.question}
            answer={faq.answer}
            list={faq.list}
            defaultState={faq.defaultState}
          />
        ))}
      </div>
    </div>
  );
};

export default FaqSection;
