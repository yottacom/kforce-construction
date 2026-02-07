import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | K Force Construction LLC - NYC Construction Portfolio",
  description: "Explore K Force Construction's portfolio of completed projects including window installations, storefronts, and affordable housing developments across NYC.",
};

export default function ProjectsPage() {
  const projects = [
    {
      id: 1,
      title: "Bronx Affordable Housing Complex",
      category: "Affordable Housing",
      location: "South Bronx, NY",
      description: "Complete window installation for a 120-unit affordable housing development. Energy-efficient systems designed for long-term performance.",
      scope: "120 units, 480 windows",
      gradient: "from-navy-600 via-navy-700 to-navy-800",
    },
    {
      id: 2,
      title: "Manhattan Retail Storefront",
      category: "Storefront",
      location: "Midtown Manhattan, NY",
      description: "Custom aluminum storefront system with automatic doors and ADA-compliant entrance for a high-traffic retail location.",
      scope: "2,500 sq ft storefront",
      gradient: "from-bronze-500 via-bronze-600 to-bronze-700",
    },
    {
      id: 3,
      title: "Queens Commercial Building",
      category: "Window Installation",
      location: "Long Island City, NY",
      description: "Full window replacement for a 6-story commercial building. Modern, energy-efficient glazing throughout.",
      scope: "240 windows replaced",
      gradient: "from-navy-700 via-navy-800 to-navy-900",
    },
    {
      id: 4,
      title: "Brooklyn Mixed-Use Development",
      category: "Commercial Renovation",
      location: "Downtown Brooklyn, NY",
      description: "Ground-floor commercial buildout including storefront, interior glazing, and office partitions.",
      scope: "15,000 sq ft renovation",
      gradient: "from-gold-600 via-bronze-600 to-bronze-700",
    },
    {
      id: 5,
      title: "Harlem Community Center",
      category: "Affordable Housing",
      location: "Harlem, NY",
      description: "Window and door installation for a community-focused affordable housing project with community spaces.",
      scope: "85 units + community areas",
      gradient: "from-navy-600 via-navy-700 to-navy-800",
    },
    {
      id: 6,
      title: "Bronx Medical Office Building",
      category: "Commercial Renovation",
      location: "Fordham, Bronx, NY",
      description: "Complete renovation of medical office space including new storefront entrance and interior upgrades.",
      scope: "8,000 sq ft medical office",
      gradient: "from-bronze-600 via-bronze-700 to-navy-800",
    },
    {
      id: 7,
      title: "Staten Island Retail Plaza",
      category: "Storefront",
      location: "Staten Island, NY",
      description: "Multi-tenant retail plaza storefront installation with coordinated design across 5 retail spaces.",
      scope: "5 retail storefronts",
      gradient: "from-navy-700 via-navy-800 to-navy-900",
    },
    {
      id: 8,
      title: "Upper West Side Residential",
      category: "Window Installation",
      location: "Upper West Side, NY",
      description: "Historic window replacement maintaining architectural integrity while improving energy efficiency.",
      scope: "Pre-war building, 60 windows",
      gradient: "from-gold-500 via-gold-600 to-bronze-600",
    },
    {
      id: 9,
      title: "East Bronx Senior Housing",
      category: "Affordable Housing",
      location: "Soundview, Bronx, NY",
      description: "Accessible-design window systems for senior affordable housing development.",
      scope: "75 accessible units",
      gradient: "from-navy-600 via-navy-700 to-bronze-700",
    },
  ];

  const categories = ["All", "Window Installation", "Storefront", "Affordable Housing", "Commercial Renovation"];

  const stats = [
    { number: "150+", label: "Projects Completed" },
    { number: "500K+", label: "Sq Ft Renovated" },
    { number: "5", label: "NYC Boroughs Served" },
    { number: "100%", label: "Client Satisfaction" },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-navy-900 overflow-hidden">
        <div className="absolute inset-0 hero-pattern"></div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy-50 to-transparent"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-gold-400 font-semibold text-sm tracking-widest uppercase">Our Portfolio</span>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white">
              Featured Projects
            </h1>
            <p className="mt-6 text-navy-200 text-lg max-w-2xl mx-auto">
              Explore our portfolio of completed projects across New York City. 
              Every project reflects our commitment to quality and excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-navy-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl font-heading font-black text-gold-600 mb-1">
                  {stat.number}
                </div>
                <div className="text-navy-600 text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b border-navy-100 sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  index === 0
                    ? "bg-navy-900 text-white"
                    : "bg-navy-50 text-navy-600 hover:bg-navy-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group rounded-2xl overflow-hidden card-hover bg-white border border-navy-100"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`}></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                      <span className="text-white font-heading font-bold text-2xl">K</span>
                    </div>
                  </div>
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center text-navy-400 text-sm mb-2">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {project.location}
                  </div>
                  <h3 className="text-xl font-heading font-bold text-navy-900 mb-2 group-hover:text-gold-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-navy-600 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-navy-100">
                    <span className="text-navy-400 text-xs font-medium uppercase tracking-wider">
                      {project.scope}
                    </span>
                    <span className="text-gold-500 text-sm font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center">
                      View Details
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-24 bg-navy-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <svg className="w-12 h-12 text-gold-400 mx-auto mb-8" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <blockquote className="text-2xl sm:text-3xl font-heading font-medium text-white leading-relaxed mb-8">
            &ldquo;K Force Construction delivered exceptional work on our affordable housing project. 
            Their attention to detail, professionalism, and commitment to quality made them 
            the perfect partner for our development.&rdquo;
          </blockquote>
          <div>
            <p className="text-gold-400 font-semibold">Housing Development Partner</p>
            <p className="text-navy-400 text-sm">Bronx, NY</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy-900 mb-6">
            Let&apos;s Build Your Next Project
          </h2>
          <p className="text-navy-600 text-lg mb-10">
            Ready to add your project to our portfolio? Contact us today 
            for a free consultation and see how we can bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-gold-500 to-bronze-500 text-navy-900 font-bold text-lg rounded-xl hover:from-gold-400 hover:to-bronze-400 transition-all duration-300 btn-shine shadow-lg shadow-gold-500/25"
            >
              Start Your Project
            </Link>
            <Link
              href="/services"
              className="w-full sm:w-auto px-8 py-4 bg-navy-900 text-white font-semibold text-lg rounded-xl hover:bg-navy-800 transition-all duration-300"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
