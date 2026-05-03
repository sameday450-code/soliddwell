import Link from "next/link";
import {
  Search,
  MapPin,
  MessageSquare,
  Shield,
  Building2,
  ArrowRight,
  Star,
  Heart,
  ChevronRight,
} from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const FEATURES = [
  {
    icon: Search,
    title: "Smart Search",
    description:
      "Filter by location, price, property type, amenities and more to find your ideal rental.",
  },
  {
    icon: MapPin,
    title: "Map Discovery",
    description:
      "Explore properties on an interactive map. See nearby listings and neighborhoods at a glance.",
  },
  {
    icon: MessageSquare,
    title: "Real-Time Chat",
    description:
      "Message property owners and agents directly. Get instant responses and schedule viewings.",
  },
  {
    icon: Shield,
    title: "Secure Platform",
    description:
      "Verified listings, secure payments, and role-based access control keep your data safe.",
  },
  {
    icon: Heart,
    title: "Save Favorites",
    description:
      "Bookmark properties you love and get notified when prices change or similar listings appear.",
  },
  {
    icon: Star,
    title: "Reviews & Ratings",
    description:
      "Read authentic reviews from tenants. Make informed decisions based on real experiences.",
  },
];

const STATS = [
  { value: "10K+", label: "Properties Listed" },
  { value: "25K+", label: "Happy Tenants" },
  { value: "5K+", label: "Verified Agents" },
  { value: "98%", label: "Satisfaction Rate" },
];

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative pt-32 pb-20 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-accent)_0%,_transparent_50%)] opacity-5" />
          <div className="max-w-7xl mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 bg-card border border-border rounded-full px-4 py-1.5 mb-8 text-sm text-text-secondary">
              <Building2 className="h-4 w-4 text-accent" />
              <span>The future of property rentals</span>
              <ChevronRight className="h-3 w-3" />
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
              Find Your Perfect
              <br />
              <span className="text-accent">Rental Home</span>
            </h1>

            <p className="text-text-secondary text-lg sm:text-xl max-w-2xl mx-auto mb-10">
              Discover thousands of verified rental properties. Search by
              location, price, and amenities. Connect directly with property
              owners and agents.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link
                href="/properties"
                className="bg-accent text-background px-8 py-3.5 rounded-2xl font-semibold text-lg hover:bg-accent-hover transition-colors flex items-center justify-center gap-2"
              >
                Browse Properties
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/register"
                className="bg-card border border-border text-text-primary px-8 py-3.5 rounded-2xl font-semibold text-lg hover:bg-card-alt transition-colors"
              >
                List Your Property
              </Link>
            </div>

            {/* Search bar preview */}
            <div className="max-w-3xl mx-auto bg-card border border-border rounded-2xl p-4 flex flex-col sm:flex-row gap-3">
              <div className="flex-1 flex items-center gap-3 bg-background rounded-xl px-4 py-3">
                <Search className="h-5 w-5 text-text-secondary shrink-0" />
                <span className="text-text-secondary">
                  Search by city, neighborhood, or address...
                </span>
              </div>
              <div className="flex items-center gap-3 bg-background rounded-xl px-4 py-3">
                <MapPin className="h-5 w-5 text-text-secondary shrink-0" />
                <span className="text-text-secondary">Location</span>
              </div>
              <Link
                href="/properties"
                className="bg-accent text-background px-6 py-3 rounded-xl font-semibold hover:bg-accent-hover transition-colors shrink-0"
              >
                Search
              </Link>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 px-4 border-y border-border bg-card/50">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-accent mb-2">
                  {stat.value}
                </div>
                <div className="text-text-secondary text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Everything You Need to
                <span className="text-accent"> Find Home</span>
              </h2>
              <p className="text-text-secondary text-lg max-w-2xl mx-auto">
                SolidDwell provides a complete platform for renters, property
                owners, and agents.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {FEATURES.map((feature) => (
                <div
                  key={feature.title}
                  className="bg-card border border-border rounded-2xl p-6 hover:border-accent/30 transition-colors group"
                >
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                    <feature.icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto bg-card border border-border rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-accent)_0%,_transparent_60%)] opacity-5" />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Ready to Find Your Next Home?
              </h2>
              <p className="text-text-secondary text-lg mb-8 max-w-xl mx-auto">
                Join thousands of renters who found their perfect property on
                SolidDwell. Start your search today.
              </p>
              <Link
                href="/register"
                className="inline-flex items-center gap-2 bg-accent text-background px-8 py-3.5 rounded-2xl font-semibold text-lg hover:bg-accent-hover transition-colors"
              >
                Get Started Free
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
