"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useSession, signIn, signOut } from "next-auth/react";

export default function Header() {
  const { data: session, status } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link
              href="/"
              className="text-2xl font-bold text-green-600"
              style={{ fontFamily: "var(--font-geostar)" }}
            >
              Green Jobs
            </Link>
          </div>

          <nav className="hidden space-x-8 md:flex">
            <Link
              href="/"
              className="text-gray-700 transition-colors hover:text-green-600"
            >
              Home
            </Link>
            <Link
              href="/jobs"
              className="text-gray-700 transition-colors hover:text-green-600"
            >
              Browse Jobs
            </Link>
            <Link
              href="/faqs"
              className="text-gray-700 transition-colors hover:text-green-600"
            >
              FAQs
            </Link>
            <Link
              href="/cv-tips"
              className="text-gray-700 transition-colors hover:text-green-600"
            >
              CV Tips
            </Link>
            <Link
              href="/about-us"
              className="text-gray-700 transition-colors hover:text-green-600"
            >
              About Us
            </Link>
            <Link
              href="/contact"
              className="text-gray-700 transition-colors hover:text-green-600"
            >
              Contact Us
            </Link>
            {session && (
              <Link
                href="/saved-jobs"
                className="text-gray-700 transition-colors hover:text-green-600"
              >
                Saved Jobs
              </Link>
            )}
            {session && session.user?.role === "ADMIN" && (
              <Link
                href="/admin"
                className="text-gray-700 transition-colors hover:text-green-600"
              >
                Admin
              </Link>
            )}
          </nav>

          <div className="flex items-center space-x-4">
            {status === "loading" ? (
              <div className="h-8 w-8 animate-pulse rounded-full bg-gray-200"></div>
            ) : session ? (
              <div className="hidden items-center space-x-3 md:flex">
                {session.user?.image && (
                  <img
                    src={session.user.image}
                    alt={session.user?.name || ""}
                    className="h-8 w-8 rounded-full"
                  />
                )}
                <span className="text-sm text-gray-700">
                  {session.user?.name}
                </span>
                <Button variant="outline" size="sm" onClick={() => signOut()}>
                  Sign Out
                </Button>
              </div>
            ) : (
              <div className="hidden space-x-2 sm:flex">
                <Button variant="outline" size="sm" onClick={() => signIn()}>
                  Sign In
                </Button>
                <Link href="/register">
                  <Button size="sm">Get Started</Button>
                </Link>
              </div>
            )}

            <button
              type="button"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition-all duration-300 hover:border-green-500 hover:text-green-600 md:hidden"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-label="Toggle navigation menu"
            >
              <div className="relative flex h-5 w-5 flex-col justify-center">
                <span
                  className={`absolute h-0.5 w-full rounded-full bg-current transition-all duration-300 ${isMenuOpen ? "rotate-45" : "-translate-y-1.5"}`}
                />
                <span
                  className={`h-0.5 w-full rounded-full bg-current transition-all duration-300 ${isMenuOpen ? "opacity-0" : "opacity-100"}`}
                />
                <span
                  className={`absolute h-0.5 w-full rounded-full bg-current transition-all duration-300 ${isMenuOpen ? "-rotate-45" : "translate-y-1.5"}`}
                />
              </div>
            </button>
          </div>
        </div>

        <div
          className={`mobile-menu-panel overflow-hidden rounded-2xl border border-green-500/70 bg-white/95 shadow-xl shadow-green-500/10 backdrop-blur-sm transition-all duration-300 ease-out md:hidden ${isMenuOpen ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0"}`}
        >
          <div className="overflow-y-auto px-3 pb-8 pt-4">
            {session && (
              <div className="mb-3 flex items-center gap-3 rounded-xl border border-green-100 bg-green-50/80 px-3 py-3">
                {session.user?.image && (
                  <img
                    src={session.user.image}
                    alt={session.user?.name || ""}
                    className="h-10 w-10 rounded-full border border-green-200"
                  />
                )}
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-gray-900">
                    {session.user?.name}
                  </p>
                  <p className="truncate text-xs text-gray-500">
                    {session.user?.email}
                  </p>
                </div>
              </div>
            )}

            <nav className="flex flex-col space-y-1">
              <Link
                href="/"
                className="rounded-lg px-3 py-2 text-gray-700 transition-colors hover:bg-green-50 hover:text-green-600"
                onClick={closeMenu}
              >
                Home
              </Link>
              <Link
                href="/jobs"
                className="rounded-lg px-3 py-2 text-gray-700 transition-colors hover:bg-green-50 hover:text-green-600"
                onClick={closeMenu}
              >
                Browse Jobs
              </Link>
              <Link
                href="/faqs"
                className="rounded-lg px-3 py-2 text-gray-700 transition-colors hover:bg-green-50 hover:text-green-600"
                onClick={closeMenu}
              >
                FAQs
              </Link>
              <Link
                href="/cv-tips"
                className="rounded-lg px-3 py-2 text-gray-700 transition-colors hover:bg-green-50 hover:text-green-600"
                onClick={closeMenu}
              >
                CV Tips
              </Link>
              <Link
                href="/about-us"
                className="rounded-lg px-3 py-2 text-gray-700 transition-colors hover:bg-green-50 hover:text-green-600"
                onClick={closeMenu}
              >
                About Us
              </Link>
              <Link
                href="/contact"
                className="rounded-lg px-3 py-2 text-gray-700 transition-colors hover:bg-green-50 hover:text-green-600"
                onClick={closeMenu}
              >
                Contact Us
              </Link>
              {session && (
                <Link
                  href="/saved-jobs"
                  className="rounded-lg px-3 py-2 text-gray-700 transition-colors hover:bg-green-50 hover:text-green-600"
                  onClick={closeMenu}
                >
                  Saved Jobs
                </Link>
              )}
              {session && session.user?.role === "ADMIN" && (
                <Link
                  href="/admin"
                  className="rounded-lg px-3 py-2 text-gray-700 transition-colors hover:bg-green-50 hover:text-green-600"
                  onClick={closeMenu}
                >
                  Admin
                </Link>
              )}
            </nav>

            {session ? (
              <div className="mt-4 border-t border-gray-200 pt-4">
                <Button
                  variant="outline"
                  className="w-full justify-center"
                  onClick={() => {
                    closeMenu();
                    signOut();
                  }}
                >
                  Sign Out
                </Button>
              </div>
            ) : (
              <div className="mt-4 flex flex-col gap-2 border-t border-gray-200 pt-4">
                <Button
                  className="w-full justify-center"
                  variant="outline"
                  onClick={() => {
                    closeMenu();
                    signIn();
                  }}
                >
                  Sign In
                </Button>
                <Link href="/register" onClick={closeMenu}>
                  <Button className="w-full justify-center">Get Started</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
