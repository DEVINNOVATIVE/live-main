"use client";

import QuestionAccordion from "@/components/accordion/QuestionAccordion";

const FaqQuestions = () => {
  const faqs = [
    {
      question: "What is Crypto Data Live?",
      answer:
        "Crypto Data Live is a full-service data, analytics, and AI platform ushering in a new age of financial insights. We don’t do averages because it sacrifices accuracy. Our data is real-time and raw from source, so everyone from traders and quants, to individuals and institutions can plug in and up their game.",
    },
    {
      question: "How can I get started with Crypto Data Live?",
      answer:
        "Whether you’re an individual analyst, team of developers or international enterprise, we have a range of scalable price plans to suit your needs. And thanks to one-click onboarding combined with top-tier customer support, getting started is quick and easy.",
    },
    {
      question: "What makes CDL data so special?",
      answer:
        "Most data is average, ours is accurate. CDL is bringing precision to decentralized data via real-world data that’s delivered in real-time. We run multiple instances from various data centres spread across the world independently. And we constantly re-evaluate our analytics, sources, and feeds, including oracles, web sockets, APIs, and smart contracts.",
    },
    {
      question: "What will the analytics tell me?",
      answer:
        "Our analytics weaponise our AI Agents who wield them to empower you to make better and safer trades. Get alerts for price changes, discrepancies, tightening spreads, changes in price slippage curves, shifts in liquidity, and massive buy orders. These aren’t narrow data sets; we pull from various geo locations and direct from regional order books. Our data is live where others have lag.",
    },
    {
      question: "How do I use CDL’s AI Agents?",
      answer:
        "Crypto Data Live AI Agents are your on-chain portfolio assistant. Going beyond just price predictions, our agents work 24-7, 365, to find hidden opportunities and flag warnings in the market so you never miss a move.",
    },
  ];

  return (
    <div className="flex w-full items-center">
      <div className="flex w-full flex-col gap-5 pb-20">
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

export default FaqQuestions;
