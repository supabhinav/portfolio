"use client";
import { useState } from "react";
import { profile } from "@/data/content";
import { Reveal } from "../motion/Reveal";
import { ArrowUpRight } from "../Icons";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  const links = [
    { href: profile.links.linkedin, label: "LinkedIn", sub: "in/supabhinav" },
    { href: profile.links.github, label: "GitHub", sub: "supabhinav" },
    { href: profile.links.leetcode, label: "LeetCode", sub: "u/supabhinav" },
    { href: profile.resume, label: "Résumé", sub: "PDF" },
  ];

  return (
    <section id="contact" className="mx-auto max-w-7xl scroll-mt-24 px-6 pb-24 pt-28">
      <Reveal>
        <div className="rule flex items-baseline justify-between pt-4 text-sm text-muted">
          <span>Contact</span><span className="font-mono text-xs">(08)</span>
        </div>
        <h2 className="mt-10 text-[15vw] font-medium leading-[0.9] tracking-[-0.045em] md:text-[9rem]">
          Get in <span className="text-gradient">touch.</span>
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-16 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <p className="max-w-lg text-lg leading-relaxed text-fg/85">
            I&apos;m looking for SDE, ML engineering and GenAI roles. If you&apos;re hiring, want to talk about my research, or have a question about any of these projects, email is the quickest way to reach me.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href={`mailto:${profile.email}`} className="text-2xl font-medium underline decoration-accent decoration-2 underline-offset-8 hover:text-accent md:text-3xl">
              {profile.email}
            </a>
            <button onClick={copy} className="rounded-full border border-line px-3 py-1 text-xs text-muted hover:text-fg">
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="border-t border-line">
            {links.map((l) => (
              <li key={l.label} className="border-b border-line">
                <a href={l.href} target="_blank" rel="noreferrer" className="group flex items-center justify-between py-4 hover:text-accent">
                  <span className="text-lg">{l.label}</span>
                  <span className="flex items-center gap-2 text-sm text-muted group-hover:text-accent">
                    {l.sub}<ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
