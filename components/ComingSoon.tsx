import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";

type ComingSoonProps = {
  title: string;
  blurb?: string;
};

/**
 * On-brand placeholder for a section page that has its own route but no
 * content yet. Reuses the shared nav and footer so the page is complete and
 * consistent; replaced by the real page as each section is built.
 */
export default function ComingSoon({ title, blurb }: ComingSoonProps) {
  return (
    <main className="relative flex min-h-screen w-full flex-col overflow-x-clip bg-paper">
      <Navbar />
      <section className="mx-auto flex w-full max-w-shell flex-1 flex-col justify-center px-5 py-[clamp(5rem,16vh,9rem)] lg:px-10">
        <h1 className="max-w-[16ch] text-[clamp(2.6rem,6.5vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-ink">
          {title}
        </h1>
        <span className="mt-6 inline-flex w-fit items-center self-start rounded-full border border-accent/35 bg-accent/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
          Coming soon
        </span>
        <p className="mt-6 max-w-[48ch] text-[clamp(1.05rem,1.3vw,1.25rem)] font-medium leading-[1.6] text-ink/65">
          {blurb ??
            "This page is on its way. In the meantime, explore what we build, test and modernize for enterprises."}
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href="/capabilities"
            className="group inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-accent bg-transparent px-6 py-3.5 text-[15px] font-bold text-accent transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent hover:text-paper"
          >
            Explore our capabilities
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={2.2}
            />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-ink/20 px-6 py-3.5 text-[15px] font-bold text-ink transition-colors duration-200 hover:border-ink/45 hover:bg-ink/[0.04]"
          >
            Back to home
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
