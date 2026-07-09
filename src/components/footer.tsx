import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/product-approach", label: "Product Approach" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-deep">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="text-sm font-semibold tracking-tight text-white">
              Yashawant Parab
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Senior Product Manager building AI-enabled decision systems for
              complex operational domains. Based in Berlin, Germany.
            </p>
            <div className="mt-4 flex items-center gap-4">
              <a
                href="https://www.linkedin.com/in/yashawant-parab-352199102/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-slate-500 transition-colors hover:text-white"
              >
                <LinkedinIcon className="size-5" />
              </a>
              <a
                href="https://github.com/YashawantParab"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-slate-500 transition-colors hover:text-white"
              >
                <GithubIcon className="size-5" />
              </a>
              <a
                href="mailto:yashawant.parab07@gmail.com"
                aria-label="Email"
                className="text-slate-500 transition-colors hover:text-white"
              >
                <Mail className="size-5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                Site
              </p>
              <ul className="mt-3 space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                Focus
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                <li>AI Strategy &amp; Governance</li>
                <li>Energy &amp; Regulation</li>
                <li>AdTech &amp; Campaign Operations</li>
                <li>Telecom &amp; OTT Platforms</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Yashawant Parab. All rights reserved.</p>
          <p>Berlin, Germany &middot; Available for Senior / Lead Product roles</p>
        </div>
      </div>
    </footer>
  );
}
