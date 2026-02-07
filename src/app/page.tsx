import Link from "next/link";

export default function Home() {
  const services = [
    {
      title: "Window Installation",
      description: "Premium window systems for commercial and residential properties. Energy-efficient, durable, and professionally installed.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 9h16M9 4v16" />
        </svg>
      ),
    },
    {
      title: "Storefront Systems",
      description: "Custom storefront installations that make your business stand out. Modern designs with maximum durability.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
    {
      title: "Affordable Housing",
      description: "Committed to NYC's affordable housing initiatives. Quality construction that serves our community.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
    },
    {
      title: "Commercial Renovations",
      description: "Transform your commercial space with expert renovations. On-time, on-budget, beyond expectations.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
    },
  ];

  const projects = [
    {
      title: "Bronx Affordable Housing Complex",
      category: "Affordable Housing",
      image: "bg-gradient-to-br from-navy-600 to-navy-800",
    },
    {
      title: "Manhattan Retail Storefront",
      category: "Storefront",
      image: "bg-gradient-to-br from-bronze-500 to-bronze-700",
    },
    {
      title: "Queens Commercial Windows",
      category: "Window Installation",
      image: "bg-gradient-to-br from-navy-700 to-navy-900",
    },
  ];

  const stats = [
    { number: "150+", label: "Projects Completed" },
    { number: "10+", label: "Years Experience" },
    { number: "100%", label: "Client Satisfaction" },
    { number: "NYC", label: "Proud to Serve" },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background with NYC skyline feel */}
        <div className="absolute inset-0 bg-navy-900">
          <div className="absolute inset-0 hero-pattern"></div>
          {/* Geometric pattern overlay */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 left-0 w-full h-full" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4a50d' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}></div>
          </div>
          {/* Gradient overlay */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy-950 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-gold-500/20 border border-gold-500/30 rounded-full mb-8">
            <span className="w-2 h-2 bg-gold-400 rounded-full mr-2 animate-pulse"></span>
            <span className="text-gold-400 text-sm font-semibold">Woman-Owned NYC Construction Company</span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-black text-white mb-6 leading-tight">
            Building NYC&apos;s Future<br />
            <span className="gradient-text">with Strength</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-navy-200 mb-10 leading-relaxed">
            Premier window installations, storefronts, and affordable housing projects 
            in the Bronx and greater NYC. Quality craftsmanship meets unwavering dedication.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-gold-500 to-bronze-500 text-navy-900 font-bold text-lg rounded-xl hover:from-gold-400 hover:to-bronze-400 transition-all duration-300 btn-shine shadow-lg shadow-gold-500/25"
            >
              Get Free Estimate
            </Link>
            <Link
              href="/projects"
              className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-navy-400 text-white font-semibold text-lg rounded-xl hover:border-gold-400 hover:text-gold-400 transition-all duration-300"
            >
              View Our Work
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl font-heading font-black text-gold-400 mb-1">
                  {stat.number}
                </div>
                <div className="text-navy-300 text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <div className="w-6 h-10 border-2 border-navy-400 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-gold-400 rounded-full animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="text-center mb-16">
            <span className="text-gold-500 font-semibold text-sm tracking-widest uppercase">What We Do</span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-navy-900">
              Our Expert Services
            </h2>
            <p className="mt-4 text-navy-600 text-lg max-w-2xl mx-auto">
              From windows to storefronts, we deliver exceptional construction services 
              that stand the test of time.
            </p>
          </div>

          {/* Services grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group p-8 bg-navy-50 rounded-2xl card-hover border border-transparent hover:border-gold-200"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-gold-400 to-bronze-500 rounded-xl flex items-center justify-center text-navy-900 mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-heading font-bold text-navy-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-navy-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center text-gold-600 hover:text-gold-700 font-semibold group"
            >
              Explore All Services
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-24 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="text-center mb-16">
            <span className="text-gold-400 font-semibold text-sm tracking-widest uppercase">Our Portfolio</span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white">
              Featured Projects
            </h2>
            <p className="mt-4 text-navy-300 text-lg max-w-2xl mx-auto">
              Explore our latest work across New York City. Every project reflects 
              our commitment to excellence.
            </p>
          </div>

          {/* Projects grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group relative h-80 rounded-2xl overflow-hidden card-hover"
              >
                <div className={`absolute inset-0 ${project.image}`}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-900/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="inline-block px-3 py-1 bg-gold-500/20 text-gold-400 text-xs font-semibold rounded-full mb-3">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-heading font-bold text-white group-hover:text-gold-400 transition-colors">
                    {project.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Link
              href="/projects"
              className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-gold-400 text-gold-400 font-semibold rounded-xl hover:bg-gold-400 hover:text-navy-900 transition-all duration-300"
            >
              View All Projects
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image placeholder */}
            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-navy-800 to-navy-900 rounded-2xl overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-gradient-to-br from-gold-400 to-bronze-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-navy-900 font-heading font-black text-4xl">K</span>
                    </div>
                    <p className="text-navy-300 text-sm">K Force Construction</p>
                  </div>
                </div>
              </div>
              {/* Accent decoration */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold-400/20 rounded-2xl -z-10"></div>
              <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-gold-400/30 rounded-2xl -z-10"></div>
            </div>

            {/* Content */}
            <div>
              <span className="text-gold-500 font-semibold text-sm tracking-widest uppercase">About K Force</span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-heading font-bold text-navy-900">
                Led by Vision.<br />
                <span className="gradient-text">Built with Strength.</span>
              </h2>
              <p className="mt-6 text-navy-600 text-lg leading-relaxed">
                Founded by <strong className="text-navy-900">Karina De La Cruz</strong>, K Force Construction LLC 
                represents the power of dedication, expertise, and community commitment. As a woman-owned 
                business in the heart of the Bronx, we bring a unique perspective to every project.
              </p>
              <p className="mt-4 text-navy-600 leading-relaxed">
                Our mission is simple: deliver exceptional quality while creating opportunities and 
                building lasting relationships. From affordable housing to commercial storefronts, 
                we approach every job with the same level of care and professionalism.
              </p>

              {/* Key points */}
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  "Woman-Owned Business",
                  "NYC Licensed & Insured",
                  "Community Focused",
                  "Quality Guaranteed",
                ].map((point, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-navy-700 text-sm font-medium">{point}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/about"
                className="inline-flex items-center mt-8 text-gold-600 hover:text-gold-700 font-semibold group"
              >
                Read Our Full Story
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-bronze-500/5 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-navy-200 text-lg mb-10 max-w-2xl mx-auto">
            Get in touch today for a free consultation and estimate. 
            Let&apos;s build something exceptional together.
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
              className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-navy-400 text-white font-semibold text-lg rounded-xl hover:border-gold-400 hover:text-gold-400 transition-all duration-300 flex items-center justify-center gap-2"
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
