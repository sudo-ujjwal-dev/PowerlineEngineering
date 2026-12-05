import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  currentPage: string;
}

export function PageBanner({ eyebrow, title, description, currentPage }: PageBannerProps) {
  return (
    <section className="bg-engineering-grid border-b border-[#1E3A5F] bg-[#102A43] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-[#9FB3C8]">
          <Link to="/" className="transition hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-medium text-white">{currentPage}</span>
        </nav>

        <p className="font-mono text-xs font-medium tracking-widest text-[#63B3ED] uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#D9E2EC]">
          {description}
        </p>
      </div>
    </section>
  );
}
