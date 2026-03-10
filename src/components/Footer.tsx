import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-riot-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-ccs-red flex items-center justify-center font-black text-lg">
                R
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-black text-lg tracking-tight">RIOT</span>
                <span className="text-[10px] text-riot-gray tracking-widest uppercase">
                  Research Involvement &amp; Outreach
                </span>
              </div>
            </div>
            <p className="text-sm text-riot-gray leading-relaxed">
              Making cancer research accessible for undergraduate students
              across Atlantic Canada. In proud partnership with the Canadian
              Cancer Society.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider mb-4 text-riot-gray">
              Quick Links
            </h3>
            <div className="space-y-2">
              <Link
                href="/"
                className="block text-sm text-white/70 hover:text-white transition-colors"
              >
                Home
              </Link>
              <Link
                href="/events"
                className="block text-sm text-white/70 hover:text-white transition-colors"
              >
                Events
              </Link>
              <Link
                href="/admin"
                className="block text-sm text-white/70 hover:text-white transition-colors"
              >
                Admin Dashboard
              </Link>
            </div>
          </div>

          {/* CCS */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider mb-4 text-riot-gray">
              Our Partner
            </h3>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-full bg-ccs-red flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold">
                  Canadian Cancer Society
                </p>
                <p className="text-xs text-riot-gray">Official Partner</p>
              </div>
            </div>
            <p className="text-xs text-riot-gray">
              Together, we&apos;re building the next generation of cancer
              researchers in Atlantic Canada.
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 text-center text-xs text-riot-gray">
          &copy; {new Date().getFullYear()} RIOT — Research Involvement &amp;
          Outreach Team. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
