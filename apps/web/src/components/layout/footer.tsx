import Link from "next/link";
import { Building2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Building2 className="h-6 w-6 text-accent" />
              <span className="text-lg font-bold">SolidDwell</span>
            </div>
            <p className="text-text-secondary text-sm">
              Modern real estate rental platform. Discover, search, and rent
              properties with ease.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-text-secondary text-sm">
              <li>
                <Link href="/properties" className="hover:text-text-primary transition-colors">
                  Browse Properties
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-text-primary transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/map" className="hover:text-text-primary transition-colors">
                  Map Search
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">For Agents</h4>
            <ul className="space-y-2 text-text-secondary text-sm">
              <li>
                <Link href="/register" className="hover:text-text-primary transition-colors">
                  List Your Property
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-text-primary transition-colors">
                  Agent Plans
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-text-primary transition-colors">
                  Agent Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-text-secondary text-sm">
              <li>
                <span className="hover:text-text-primary transition-colors cursor-pointer">
                  Help Center
                </span>
              </li>
              <li>
                <span className="hover:text-text-primary transition-colors cursor-pointer">
                  Privacy Policy
                </span>
              </li>
              <li>
                <span className="hover:text-text-primary transition-colors cursor-pointer">
                  Terms of Service
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-text-secondary text-sm">
          <p>&copy; {new Date().getFullYear()} SolidDwell. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
