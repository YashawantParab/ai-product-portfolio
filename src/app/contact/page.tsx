import type { Metadata } from "next";
import { Mail, MapPin, BriefcaseBusiness } from "lucide-react";
import { SectionHeader } from "@/components/section-header";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Yashawant Parab — Senior / Lead Product roles in AI, energy, AdTech, growth systems, and media platforms. Based in Berlin, Germany.",
};

const CONTACT_CHANNELS = [
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: "linkedin.com/in/yashawant-parab-352199102",
    href: "https://www.linkedin.com/in/yashawant-parab-352199102/",
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "github.com/YashawantParab",
    href: "https://github.com/YashawantParab",
  },
  {
    icon: Mail,
    label: "Email",
    value: "yashawant.parab07@gmail.com",
    href: "mailto:yashawant.parab07@gmail.com",
  },
];

export default function ContactPage() {
  return (
    <section className="bg-navy">
      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        <SectionHeader
          eyebrow="Contact"
          title="Get in touch"
          description="Open to conversations about Senior and Lead Product roles focused on AI, energy, AdTech, growth systems, and media platforms."
        />

        <div className="mt-10 space-y-3">
          {CONTACT_CHANNELS.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              target={channel.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={channel.href.startsWith("mailto:") ? undefined : "noreferrer"}
              className="flex items-center gap-4 rounded-xl border border-white/10 bg-slate-section/60 p-5 transition-colors hover:border-white/20"
            >
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                <channel.icon className="size-4.5 text-white" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {channel.label}
                </p>
                <p className="mt-0.5 text-sm font-medium text-slate-200">
                  {channel.value}
                </p>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-slate-section/60 p-5">
            <div className="flex items-center gap-2.5 text-slate-200">
              <MapPin className="size-4.5 text-emerald-500" />
              <p className="text-sm font-semibold">Location</p>
            </div>
            <p className="mt-2 text-sm text-slate-400">Berlin, Germany</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-section/60 p-5">
            <div className="flex items-center gap-2.5 text-slate-200">
              <BriefcaseBusiness className="size-4.5 text-emerald-500" />
              <p className="text-sm font-semibold">Availability</p>
            </div>
            <p className="mt-2 text-sm text-slate-400">
              Senior / Lead Product roles in AI, energy, AdTech, growth
              systems, and media platforms.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
