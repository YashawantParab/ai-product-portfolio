import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTASection({
  title,
  description,
  primaryLabel = "View Case Studies",
  primaryHref = "/projects",
  secondaryLabel = "Connect on LinkedIn",
  secondaryHref = "https://www.linkedin.com/in/yashawant-parab-352199102/",
}: {
  title: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-navy-deep">
      <div className="bg-grid absolute inset-0 opacity-40" />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-px w-full -translate-x-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent"
        aria-hidden
      />
      <div className="relative mx-auto max-w-4xl px-6 py-20 text-center sm:py-24">
        <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-400 sm:text-lg">
            {description}
          </p>
        )}
        <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Button
            size="lg"
            className="h-11 w-full justify-center bg-white text-navy hover:bg-slate-200 sm:h-9 sm:w-auto"
            render={<Link href={primaryHref} />}
          >
            {primaryLabel}
            <ArrowRight className="ml-1.5 size-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-11 w-full justify-center border-white/15 bg-transparent text-slate-100 hover:bg-white/5 sm:h-9 sm:w-auto"
            render={<Link href={secondaryHref} />}
          >
            {secondaryLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
