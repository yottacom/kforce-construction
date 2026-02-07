import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-navy-100">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-gold-400 to-bronze-500 rounded-lg flex items-center justify-center">
                <span className="text-navy-900 font-heading font-black text-2xl">K</span>
              </div>
              <div>
                <span className="text-white font-heading font-bold text-xl tracking-tight">
                  K Force
                </span>
                <span className="block text-gold-400 text-xs font-medium tracking-widest uppercase">
                  Construction LLC
                </span>
              </div>
            </Link>
            <p className="text-navy-300 text-sm leading-relaxed mb-6">
              Woman-owned construction company delivering excellence in window installations, 
              storefronts, and affordable housing projects across the Bronx and greater NYC area.
            </p>
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 bg-gold-500/20 text-gold-400 text-xs font-semibold rounded-full">
                Woman-Owned
              </span>
              <span className="px-3 py-1 bg-navy-700 text-navy-200 text-xs font-semibold rounded-full">
                NYC Licensed
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-heading font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {["Home", "About", "Services", "Projects", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                    className="text-navy-300 hover:text-gold-400 transition-colors duration-200 text-sm flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-gold-400 mr-0 group-hover:mr-2 transition-all duration-200"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-heading font-bold text-lg mb-6">Our Services</h3>
            <ul className="space-y-3">
              {[
                "Window Installation",
                "Storefront Systems",
                "Affordable Housing",
                "Commercial Renovations",
                "Glass & Glazing",
              ].map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="text-navy-300 hover:text-gold-400 transition-colors duration-200 text-sm flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-gold-400 mr-0 group-hover:mr-2 transition-all duration-200"></span>
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-heading font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-gold-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-navy-300 text-sm">
                  1145 West Farms<br />
                  Bronx, NY 10451
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-gold-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+16466449414" className="text-navy-300 hover:text-gold-400 transition-colors text-sm">
                  (646) 644-9414
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-gold-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:Karina@kforceconstruction.com" className="text-navy-300 hover:text-gold-400 transition-colors text-sm break-all">
                  Karina@kforceconstruction.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-navy-400 text-sm text-center md:text-left">
              © {currentYear} K Force Construction LLC. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              <span className="text-navy-400 text-sm">
                Building NYC&apos;s Future with <span className="text-gold-400">Strength</span> & <span className="text-gold-400">Excellence</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
