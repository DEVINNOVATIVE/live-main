"use client";

import { useState } from "react";
import PrimaryButton from "@/components/buttons/PrimaryButton";
import Image from "next/image";

const StayInformed = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null); // To hold success or error messages
  const [submitting, setSubmitting] = useState(false); // To indicate API call in progress

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    if (!email) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      setSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setStatus({ type: "success", message: "Thank you for subscribing!" });
        setEmail("");
      } else {
        setStatus({
          type: "error",
          message: "Something went wrong. Please try again.",
        });
      }
    } catch (error) {
      console.error("Error:", error);
      setStatus({
        type: "error",
        message: "Failed to subscribe. Please try again.",
      });
    }

    setSubmitting(false);

    // Hide the alert after 5 seconds
    setTimeout(() => setStatus(null), 5000);
  };

  return (
    <div className="flex w-full items-center bg-[#7100BD] max-h-[400px] justify-center">
      <div className="flex flex-col items-center gap-3 w-full max-w-7xl py-20 px-5 relative">
        <h1 className="md:text-[44px] text-lg text-center md:leading-[48px] max-w-[750px] font-bold font-neue uppercase text-white">
          Stay informed never miss a move
        </h1>
        <form
          onSubmit={handleNewsletterSubmit}
          className="flex items-center w-full max-w-2xl static z-20 gap-2"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your Email Address"
            className="bg-transparent px-5 py-3 placeholder:text-white/50 rounded outline-none border-white border focus:border-2 w-full text-white"
          />
          <PrimaryButton
            type="submit"
            title={submitting ? "Submitting..." : "Sign up"}
            className={`w-fit ${
              submitting ? "bg-gray-400 cursor-not-allowed" : "bg-white"
            }`}
            disabled={submitting}
          />
        </form>
        {status && (
          <div
            className={`mt-4 px-4 py-2 rounded-md text-white ${
              status.type === "success" ? "bg-green-600" : "bg-red-600"
            }`}
          >
            {status.message}
          </div>
        )}
        <div className="absolute hidden md:block right-0 top-0">
          <Image
            src="/static/bg/home/make-quick-bg.svg"
            width={700}
            height={400}
            alt="Rectangles"
            loading="lazy"
          />
        </div>
        <div className="absolute md:hidden right-0 top-0">
          <Image
            src="/static/bg/home/make-quick-bg.svg"
            width={300}
            height={150}
            alt="Rectangles"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
};

export default StayInformed;
