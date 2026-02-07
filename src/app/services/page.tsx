import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | K Force Construction LLC - Window Installation, Storefronts, NYC",
  description: "K Force Construction offers premium window installation, storefront systems, affordable housing construction, and commercial renovations throughout NYC. Get a free estimate today.",
};

export default function ServicesPage() {
  const services = [
    {
      id: "windows",
      title: "Window Installation",
      subtitle: "Premium Window Systems",
      description: "Transform your property with our expert window installation services. We work with all major manufacturers to provide energy-efficient, durable, and aesthetically pleasing window solutions for both commercial and residential properties.",
      features: [
        "Energy-efficient double and triple-pane options",
        "Commercial and residential installations",
        "Window replacement and upgrades",
        "Custom sizing and configurations",
        "Professional weatherproofing",
        "Warranty-backed installations",
      ],
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 9h16M9 4v16" />
        </svg>
      ),
    },
    {
      id: "storefronts",
      title: "Storefront Systems",
      subtitle: "Commercial Storefront Solutions",
      description: "Make your business stand out with our custom storefront installations. We design and install modern, durable storefront systems that enhance curb appeal while providing security and energy efficiency.",
      features: [
        "Custom aluminum storefront systems",
        "Tempered and laminated safety glass",
        "ADA-compliant entrances",
        "Automatic door systems",
        "Security glazing options",
        "Brand-aligned custom designs",
      ],
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
    {
      id: "affordable-housing",
      title: "Affordable Housing",
      subtitle: "Community-Focused Construction",
      description: "We're proud to be part of NYC's mission to provide quality affordable housing. Our team works closely with developers, housing authorities, and community organizations to deliver projects that meet the highest standards while serving our neighborhoods.",
      features: [
        "HPD and HDC project experience",
        "Multi-family building expertise",
        "Compliance with NYC housing standards",
        "Energy-efficient construction",
        "Timely project completion",
        "Community-focused approach",
      ],
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
    },
    {
      id: "renovations",
      title: "Commercial Renovations",
      subtitle: "Space Transformation Experts",
      description: "Revitalize your commercial space with our comprehensive renovation services. From minor updates to complete buildouts, we handle every aspect of your project with precision and professionalism.",
      features: [
        "Complete commercial buildouts",
        "Office space renovations",
        "Retail space improvements",
        "Code compliance upgrades",
        "Project management",
        "Minimal business disruption",
      ],
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
    },
    {
      id: "glazing",
      title: "Glass & Glazing",
      subtitle: "Specialty Glass Solutions",
      description: "From curtain walls to skylights, our glazing services cover all your specialty glass needs. We work with architects and developers to implement innovative glass solutions that enhance any structure.",
      features: [
        "Curtain wall systems",
        "Skylights and roof glazing",
        "Glass railings and partitions",
        "Mirror installations",
        "Decorative glass applications",
        "Repair and replacement",
      ],
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      ),
    },
    {
      id: "maintenance",
      title: "Maintenance & Repairs",
      subtitle: "Keep Your Building Strong",
      description: "Protect your investment with our maintenance and repair services. We provide prompt, reliable service to address any issues and keep your windows, doors, and storefronts functioning perfectly.",
      features: [
        "Emergency repair services",
        "Preventive maintenance programs",
        "Hardware replacement",
        "Seal and weatherstrip repair",
        "Glass replacement",
        "Annual inspection services",
      ],
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ];

  const process = [
    {
      step: "01",
      title: "Consultation",
      description: "We start with a thorough consultation to understand your needs, budget, and timeline.",
    },
    {
      step: "02",
      title: "Proposal",
      description: "You'll receive a detailed proposal with transparent pricing and project specifications.",
    },
    {
      step: "03",
      title: "Execution",
      description: "Our skilled team executes the project with precision, keeping you informed every step.",
    },
    {
      step: "04",
      title: "Completion",
      description: "Final inspection, cleanup, and walkthrough to ensure your complete satisfaction.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-navy-900 overflow-hidden">
        <div className="absolute inset-0 hero-pattern"></div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-gold-400 font-semibold text-sm tracking-widest uppercase">What We Offer</span>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white">
              Our Services
            </h1>
            <p className="mt-6 text-navy-200 text-lg max-w-2xl mx-auto">
              Comprehensive construction services delivered with expertise, precision, and a commitment to excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="aspect-[4/3] bg-gradient-to-br from-navy-700 to-navy-900 rounded-2xl overflow-hidden relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-20 h-20 bg-gradient-to-br from-gold-400 to-bronze-500 rounded-2xl flex items-center justify-center text-navy-900 mx-auto mb-4">
                          {service.icon}
                        </div>
                        <p className="text-navy-300 text-sm">{service.subtitle}</p>
                      </div>
                    </div>
                    {/* Decorative elements */}
                    <div className="absolute top-4 left-4 w-16 h-16 border-2 border-gold-400/20 rounded-lg"></div>
                    <div className="absolute bottom-4 right-4 w-24 h-24 border-2 border-gold-400/20 rounded-full"></div>
                  </div>
                </div>

                {/* Content */}
                <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <span className="text-gold-500 font-semibold text-sm tracking-widest uppercase">
                    {service.subtitle}
                  </span>
                  <h2 className="mt-2 text-3xl sm:text-4xl font-heading font-bold text-navy-900">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-navy-600 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mt-8">
                    <h3 className="text-sm font-semibold text-navy-900 uppercase tracking-wider mb-4">
                      What&apos;s Included
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-start space-x-2">
                          <svg className="w-5 h-5 text-gold-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-navy-600 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center mt-8 px-6 py-3 bg-gradient-to-r from-gold-500 to-bronze-500 text-navy-900 font-semibold rounded-lg hover:from-gold-400 hover:to-bronze-400 transition-all duration-300 btn-shine"
                  >
                    Get a Quote
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gold-400 font-semibold text-sm tracking-widest uppercase">How We Work</span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-heading font-bold text-white">
              Our Process
            </h2>
            <p className="mt-4 text-navy-300 text-lg max-w-2xl mx-auto">
              A streamlined approach that ensures quality results and complete client satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={index} className="relative">
                {/* Connector line */}
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-navy-700 -translate-y-1/2 z-0">
                    <div className="absolute right-0 top-1/2 w-2 h-2 bg-gold-400 rounded-full -translate-y-1/2"></div>
                  </div>
                )}

                <div className="relative z-10 text-center lg:text-left">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-gold-400 to-bronze-500 rounded-2xl text-navy-900 font-heading font-black text-xl mb-6">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-heading font-bold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-navy-300 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy-900 mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-navy-600 text-lg mb-10">
            Contact us today for a free consultation and estimate on your next project.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-gold-500 to-bronze-500 text-navy-900 font-bold text-lg rounded-xl hover:from-gold-400 hover:to-bronze-400 transition-all duration-300 btn-shine shadow-lg shadow-gold-500/25"
            >
              Request Free Quote
            </Link>
            <a
              href="tel:+16466449414"
              className="w-full sm:w-auto px-8 py-4 bg-navy-900 text-white font-semibold text-lg rounded-xl hover:bg-navy-800 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              (646) 644-9414
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
