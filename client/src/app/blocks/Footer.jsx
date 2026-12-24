import { Link } from "react-router-dom";
import { CalendarDays } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-slate-50">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <CalendarDays className="h-4 w-4" />
              </div>
              <span>EventSphere</span>
            </div>
            <p className="text-sm leading-relaxed">
              All-in-one expo, booth, and event management platform for modern
              organizers.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              Services
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#features" className="hover:text-indigo-600 transition-colors">
                  Expo Scheduling
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-indigo-600 transition-colors">
                  Floor Plan Builder
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-indigo-600 transition-colors">
                  Exhibitor Portal
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-indigo-600 transition-colors">
                  Live Analytics
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              Company
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-indigo-600 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-indigo-600 transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <a href="#contact" className="hover:text-indigo-600 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              Legal
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#privacy" className="hover:text-indigo-600 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="hover:text-indigo-600 transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 dark:border-slate-800 pt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} EventSphere Management. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
export default Footer;





