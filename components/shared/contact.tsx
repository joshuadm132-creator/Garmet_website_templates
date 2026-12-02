"use client";

import { useState, FormEvent } from "react";
import { homepageContent } from "@/config/homepage";
import type { DesignId } from "@/config/site";

type Props = {
  design: DesignId;
};

const styles: Record<
  DesignId,
  {
    section: string;
    heading: string;
    text: string;
    label: string;
    input: string;
    button: string;
  }
> = {
  boutique: {
    section: "bg-[#24231F] text-white",
    heading: "font-serif",
    text: "text-[#D0CBC1]",
    label: "text-[#E5DED2]",
    input: "border-white/30 bg-transparent text-white placeholder:text-white/40 focus:border-[#C49A78]",
    button: "bg-[#F8F6F1] text-[#24231F] hover:bg-[#D8C9B8]",
  },
  studio: {
    section: "bg-[#D6CBB9] text-[#38342E]",
    heading: "font-serif",
    text: "text-[#71695E]",
    label: "text-[#38342E]",
    input: "border-[#B7A995] bg-transparent text-[#38342E] placeholder:text-[#817767] focus:border-[#89745D]",
    button: "bg-[#38342E] text-white hover:bg-[#655747]",
  },
  apparel: {
    section: "bg-[#202925] text-white",
    heading: "font-sans font-semibold",
    text: "text-[#C0C9C2]",
    label: "text-[#E2E8E3]",
    input: "border-white/25 bg-transparent text-white placeholder:text-white/40 focus:border-[#A8B9AC]",
    button: "bg-[#DCE5DC] text-[#202925] hover:bg-white",
  },
};

export default function ContactSection({ design }: Props) {
  const content = homepageContent[design].contact;
  const style = styles[design];

  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      id="contact"
      className={`${style.section} px-6 py-24 md:px-12 lg:py-32`}
    >
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-24">
        {/* Introduction */}
        <div>
          <p className={`mb-6 text-sm ${style.text}`}>
            {content.eyebrow}
          </p>

          <h2
            className={`${style.heading} max-w-xl text-4xl leading-tight md:text-5xl lg:text-6xl`}
          >
            {content.title}
          </h2>

          <p className={`mt-8 max-w-lg text-base leading-8 ${style.text}`}>
            {content.description}
          </p>
        </div>

        {/* Enquiry form */}
        <div>
          <form onSubmit={handleSubmit} className="space-y-7">
            <div>
              <label className={`mb-3 block text-sm ${style.label}`}>
                {content.nameLabel}
              </label>

              <input
                name="name"
                type="text"
                required
                placeholder="Enter your name"
                className={`w-full border-b px-0 py-4 outline-none ${style.input}`}
              />
            </div>

            <div>
              <label className={`mb-3 block text-sm ${style.label}`}>
                {content.emailLabel}
              </label>

              <input
                name="email"
                type="email"
                required
                placeholder="Enter your email"
                className={`w-full border-b px-0 py-4 outline-none ${style.input}`}
              />
            </div>

            <div>
              <label className={`mb-3 block text-sm ${style.label}`}>
                {content.messageLabel}
              </label>

              <textarea
                name="message"
                required
                rows={4}
                placeholder="Write your message..."
                className={`w-full resize-y border-b px-0 py-4 outline-none ${style.input}`}
              />
            </div>

            <button
              type="submit"
              className={`px-8 py-4 text-sm transition-colors ${style.button}`}
            >
              {content.buttonLabel}
            </button>
          </form>

          {submitted && (
            <p role="status" className={`mt-6 text-sm ${style.text}`}>
              This is a frontend demonstration. Your message has not been
              sent because the form is not connected to a backend yet.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}