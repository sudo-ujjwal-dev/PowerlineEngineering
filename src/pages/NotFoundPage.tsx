import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found | Powerline Engineering Pvt. Ltd."
        description="The requested page could not be found."
        path="/404"
      />
      <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center sm:px-6">
        <p className="font-mono text-xs font-semibold tracking-widest text-[#1677D2] uppercase">
          404 &mdash; Route Not Found
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-[#102A43]">
          This Page Does Not Exist
        </h1>
        <p className="mt-3 max-w-md text-sm text-[#52606D]">
          The URL you entered could not be found. Return to the homepage or explore our engineering
          services.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-md bg-[#102A43] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1677D2]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            to="/contact"
            className="rounded-md border border-[#CBD2D9] bg-white px-5 py-2.5 text-sm font-semibold text-[#102A43] transition hover:border-[#102A43]"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
