"use client";

import { dropdownItems, headerLinks } from "@/lib/header-links";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";

const Dropdown = ({ label, items }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 font-apfel font-bold hover:text-primary"
      >
        {label}
        <ChevronDown
          className={`mt-1 h-5 w-5 transition-all ease-in duration-200 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>
      <div
        className={cn(
          "absolute left-[-12px] top-8 flex flex-col rounded bg-custom-bg transition-all duration-100 ease-in",
          isOpen ? "h-fit p-1" : "h-0 overflow-hidden"
        )}
      >
        {items.map((item, index) => (
          <button
            key={index}
            onClick={() => router.push(item.href)}
            className={`px-3 py-2 text-start hover:bg-white/5 ${
              index < items.length - 1 ? "border-b border-white/10" : ""
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>
    </div>
  );
};

const NavLinks = ({ lang = "en" }) => {
  return (
    <div className="hidden items-center gap-5 text-sm 2xl:text-base 2xl:gap-8 px-10 lg:flex">
      <Dropdown label="Products" items={dropdownItems.products} />
      {headerLinks.slice(0, 2).map((link, index) => (
        <Link
          key={index}
          href={link.href}
          className="font-apfel font-bold hover:text-primary"
        >
          {link.title}
        </Link>
      ))}
      <Dropdown label="Resources" items={dropdownItems.resources} />
      <Dropdown label="About us" items={dropdownItems.about} />
      {headerLinks.slice(2).map((link, index) => (
        <Link
          key={index}
          href={link.href}
          className="font-apfel font-bold hover:text-primary"
        >
          {link.title}
        </Link>
      ))}
    </div>
  );
};

export default NavLinks;
