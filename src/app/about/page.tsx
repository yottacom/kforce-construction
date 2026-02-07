import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | K Force Construction LLC - Woman-Owned NYC Contractor",
  description: "Learn about K Force Construction LLC, a woman-owned construction company led by Karina De La Cruz. Serving the Bronx and NYC with quality window installations, storefronts, and affordable housing projects.",
};

export default function AboutPage() {
  const values = [
    {
      title: "Excellence",
      description: "We never compromise on quality. Every project receives our full attention and expertise.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
    },
    {
      title: "Integrity",
      description: "Honest communication, fair pricing, and transparent processes in everything we do.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: "Community",
      description: "We're proud to serve NYC and give back to the neighborhoods that have shaped us.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
    {
      title: "Innovation",
      description: "Embracing modern techniques and materials while respecting proven construction principles.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
    },
  ];

  const milestones = [
    { year: "Founded", event: "K Force Construction LLC established in the Bronx" },
    { year: "Growth", event: "Expanded services to include affordable housing projects" },
    { year: "Recognition", event: "Certified Woman-Owned Business Enterprise" },
    { year: "Today", event: "Serving all five boroughs with excellence" },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-navy-900 overflow-hidden">
        <div className="absolute inset-0 hero-pattern"></div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-gold-400 font-semibold text-sm tracking-widest uppercase">Our Story</span>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white">
              About K Force Construction
            </h1>
            <p className="mt-6 text-navy-200 text-lg max-w-2xl mx-auto">
              Building NYC&apos;s future with strength, integrity, and unwavering commitment to excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="relative">
              <div className="aspect-[3/4] bg-gradient-to-br from-navy-700 to-navy-900 rounded-2xl overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-32 h-32 bg-gradient-to-br from-gold-400 to-bronze-500 rounded-full flex items-center justify-center mx-auto mb-6">
                      <span className="text-navy-900 font-heading font-black text-5xl">K</span>
                    </div>
                    <p className="text-gold-400 font-heading font-bold text-xl">Karina De La Cruz</p>
                    <p className="text-navy-300 text-sm mt-2">CEO & Founder</p>
                  </div>
                </div>
              </div>
              {/* Decorations */}
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gold-400/10 rounded-2xl -z-10"></div>
              <div className="absolute top-8 -left-8 w-24 h-24 border-4 border-gold-400/20 rounded-full -z-10"></div>
            </div>

            {/* Content */}
            <div>
              <span className="inline-block px-4 py-2 bg-gold-500/10 text-gold-600 text-sm font-semibold rounded-full mb-6">
                Woman-Owned Business
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy-900 mb-6">
                Meet Karina De La Cruz
              </h2>
              <div className="space-y-4 text-navy-600 leading-relaxed">
                <p>
                  Karina De La Cruz founded K Force Construction LLC with a clear vision: 
                  to bring exceptional craftsmanship and genuine care to every construction project 
                  in New York City.
                </p>
                <p>
                  As a woman in the construction industry, Karina has broken barriers and built 
                  a company that stands for quality, integrity, and community. Her hands-on approach 
                  and dedication to client satisfaction have made K Force a trusted name in the Bronx 
                  and throughout NYC.
                </p>
                <p>
                  &ldquo;Every building tells a story,&rdquo; says Karina. &ldquo;We&apos;re not just installing windows 
                  or renovating spaces—we&apos;re helping families, businesses, and communities thrive. 
                  That&apos;s what drives us every day.&rdquo;
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <div className="flex items-center space-x-2 px-4 py-2 bg-navy-50 rounded-lg">
                  <svg className="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-navy-700 text-sm font-medium">Licensed & Insured</span>
                </div>
                <div className="flex items-center space-x-2 px-4 py-2 bg-navy-50 rounded-lg">
                  <svg className="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-navy-700 text-sm font-medium">WBE Certified</span>
                </div>
                <div className="flex items-center space-x-2 px-4 py-2 bg-navy-50 rounded-lg">
                  <svg className="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-navy-700 text-sm font-medium">NYC Local</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-navy-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-gold-500 font-semibold text-sm tracking-widest uppercase">Our Mission</span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-heading font-bold text-navy-900">
              Building With Purpose
            </h2>
            <p className="mt-6 text-navy-600 text-xl leading-relaxed">
              At K Force Construction, our mission is to deliver exceptional construction services 
              while fostering diversity, empowering our community, and setting new standards for 
              quality in the industry.
            </p>
            <div className="mt-8 inline-flex items-center space-x-4 px-6 py-3 bg-white rounded-full shadow-sm">
              <span className="text-navy-600 font-medium">Strength</span>
              <span className="w-1.5 h-1.5 bg-gold-400 rounded-full"></span>
              <span className="text-navy-600 font-medium">Quality</span>
              <span className="w-1.5 h-1.5 bg-gold-400 rounded-full"></span>
              <span className="text-navy-600 font-medium">Community</span>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gold-500 font-semibold text-sm tracking-widest uppercase">What Drives Us</span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-heading font-bold text-navy-900">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-8 group">
                <div className="w-16 h-16 bg-gradient-to-br from-gold-400 to-bronze-500 rounded-2xl flex items-center justify-center text-navy-900 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-heading font-bold text-navy-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-navy-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gold-400 font-semibold text-sm tracking-widest uppercase">Our Journey</span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-heading font-bold text-white">
              Company Milestones
            </h2>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-navy-700 -translate-x-1/2"></div>

              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`relative flex items-center mb-12 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-gold-400 rounded-full -translate-x-1/2 z-10"></div>

                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <span className="inline-block px-3 py-1 bg-gold-500/20 text-gold-400 text-sm font-semibold rounded-full mb-2">
                      {milestone.year}
                    </span>
                    <p className="text-white font-medium">{milestone.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy-900 mb-6">
            Ready to Work With Us?
          </h2>
          <p className="text-navy-600 text-lg mb-10">
            Join the many satisfied clients who have trusted K Force Construction 
            for their construction needs.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-gold-500 to-bronze-500 text-navy-900 font-bold text-lg rounded-xl hover:from-gold-400 hover:to-bronze-400 transition-all duration-300 btn-shine shadow-lg shadow-gold-500/25"
          >
            Start Your Project
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
