import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <img src="/logos/Ideal Logo White.svg" alt="Ideal Painting" className="h-10 w-auto" />
            </Link>
            <p className="text-grey-light text-sm leading-relaxed">
              Expert residential painting in Greater Alpena, MI. Real trade knowledge, detailed planning, and the right paint systems for every surface.
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">
              Navigation
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-grey-light hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-grey-light hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-grey-light hover:text-white transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-grey-light hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-grey-light hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">
              Services
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/services#interior" className="text-grey-light hover:text-white transition-colors">
                  Interior Painting
                </Link>
              </li>
              <li>
                <Link href="/services#exterior" className="text-grey-light hover:text-white transition-colors">
                  Exterior Painting
                </Link>
              </li>
              <li>
                <Link href="/services#specialty" className="text-grey-light hover:text-white transition-colors">
                  Specialty Finishes
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:9896575446"
                  className="text-grey-light hover:text-white transition-colors font-medium"
                >
                  (989) 657-5446
                </a>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sage hover:text-sage-light transition-colors font-medium"
                >
                  Start a Conversation
                </Link>
              </li>
              <li>
                <p className="text-grey-light text-sm">
                  Serving Greater Alpena, MI
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-navy-light" />

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-centre sm:text-left">
          <p className="text-grey-light text-sm">
            &copy; {currentYear} Ideal Painting. All rights reserved.
          </p>
          <p className="text-grey-light text-sm">
            Crafted with care in Michigan
          </p>
        </div>
      </div>
    </footer>
  );
}
