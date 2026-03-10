import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StatsCounter from "@/components/StatsCounter";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-riot-black via-riot-dark to-riot-navy" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-ccs-red/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-riot-navy/40 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-ccs-red/5 rounded-full blur-3xl" />
        </div>

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center pt-20">
          {/* CCS Partnership Badge */}
          <div className="animate-fade-in-up inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-5 py-2 mb-8">
            <div className="w-5 h-5 rounded-full bg-ccs-red flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-3 h-3 fill-white">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
            <span className="text-sm text-riot-gray">
              In partnership with the Canadian Cancer Society
            </span>
          </div>

          <h1 className="animate-fade-in-up text-5xl sm:text-6xl md:text-8xl font-black leading-[0.9] tracking-tight mb-6">
            <span className="gradient-text">Research</span>
            <br />
            <span className="text-white">Starts With</span>
            <br />
            <span className="text-white">
              Y<span className="gradient-text">ou</span>
            </span>
          </h1>

          <p className="animate-fade-in-up-delay-1 text-lg md:text-xl text-riot-gray max-w-2xl mx-auto mb-10 leading-relaxed">
            RIOT connects undergraduate students across{" "}
            <span className="text-white font-semibold">Atlantic Canada</span>{" "}
            with cancer research opportunities. Because the next breakthrough
            could come from{" "}
            <span className="text-ccs-red font-semibold">you</span>.
          </p>

          <div className="animate-fade-in-up-delay-2 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/events"
              className="group relative px-8 py-4 bg-ccs-red text-white font-bold rounded-xl text-lg hover:bg-ccs-red-dark transition-all animate-pulse-glow"
            >
              Explore Events
              <svg
                className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>
            <a
              href="#mission"
              className="px-8 py-4 border border-white/20 text-white font-bold rounded-xl text-lg hover:bg-white/5 transition-all"
            >
              Learn More
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="animate-fade-in-up-delay-3 mt-16">
            <div className="w-6 h-10 border-2 border-white/20 rounded-full mx-auto flex justify-center">
              <div className="w-1.5 h-3 bg-white/40 rounded-full mt-2 animate-bounce" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsCounter />

      {/* Mission Section */}
      <section id="mission" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block bg-ccs-red/10 text-ccs-red text-sm font-bold px-4 py-1.5 rounded-full mb-6">
                OUR MISSION
              </div>
              <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
                Making Cancer Research{" "}
                <span className="gradient-text">Accessible for All</span>
              </h2>
              <p className="text-riot-gray text-lg leading-relaxed mb-6">
                RIOT — the Research Involvement &amp; Outreach Team — believes
                that every undergraduate student, regardless of background or
                institution, should have the opportunity to contribute to cancer
                research. We bridge the gap between students and research labs
                across Atlantic Canada.
              </p>
              <p className="text-riot-gray leading-relaxed mb-8">
                From workshops and symposiums to hands-on lab placements and
                mentorship programs, we create pathways for students at
                Dalhousie, UNB, Memorial, UPEI, and beyond to engage with
                cutting-edge oncology research.
              </p>
              <div className="flex gap-6">
                <div className="text-center">
                  <div className="text-3xl font-black text-ccs-red">4</div>
                  <div className="text-xs text-riot-gray mt-1">Provinces</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-black text-ccs-red">12+</div>
                  <div className="text-xs text-riot-gray mt-1">
                    Partner Institutions
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-black text-ccs-red">500+</div>
                  <div className="text-xs text-riot-gray mt-1">
                    Students Reached
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-black text-ccs-red">30+</div>
                  <div className="text-xs text-riot-gray mt-1">
                    Events Hosted
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
                  title: "Research Access",
                  desc: "Connect with active cancer research labs across Atlantic Canada",
                },
                {
                  icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z",
                  title: "Mentorship",
                  desc: "Get paired with experienced researchers and graduate students",
                },
                {
                  icon: "M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z",
                  title: "Events & Workshops",
                  desc: "Attend conferences, workshops, and networking sessions",
                },
                {
                  icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
                  title: "Community",
                  desc: "Join a passionate community of students fighting cancer together",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="glass-card rounded-2xl p-6 hover:border-ccs-red/30 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-ccs-red/10 flex items-center justify-center mb-4 group-hover:bg-ccs-red/20 transition-colors">
                    <svg
                      className="w-6 h-6 text-ccs-red"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d={item.icon}
                      />
                    </svg>
                  </div>
                  <h3 className="font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-riot-gray">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-ccs-red/20 via-riot-dark to-ccs-red/20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-ccs-red/10 rounded-full blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-6">
            Ready to Make a{" "}
            <span className="gradient-text">Difference</span>?
          </h2>
          <p className="text-xl text-riot-gray mb-10 max-w-2xl mx-auto">
            Whether you&apos;re a first-year curious about research or a senior
            looking for your next project — there&apos;s a place for you here.
          </p>
          <Link
            href="/events"
            className="inline-flex items-center gap-2 px-10 py-5 bg-ccs-red text-white font-bold rounded-xl text-xl hover:bg-ccs-red-dark transition-all animate-pulse-glow"
          >
            Browse Upcoming Events
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
