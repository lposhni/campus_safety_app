export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto grid max-w-7xl gap-14 px-6 pb-24 pt-10 md:grid-cols-2 md:px-10 md:pt-16"
    >
      <div className="flex flex-col justify-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-yellow-300">
          Campus Safety, Reimagined
        </p>

        <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl">
          Never Walk Alone on Campus Again
        </h1>

        <p className="mb-8 max-w-xl text-lg leading-8 text-gray-300">
          WalkingBuddy helps students match with verified campus peers for safer
          nighttime walks, replacing fragmented habits like texting friends and
          manually sharing location with one streamlined safety experience.
        </p>

        <div className="mb-8 flex flex-wrap gap-4">
          <a
            href="#waitlist"
            className="rounded-full bg-yellow-400 px-6 py-3 font-semibold text-[#0B1B3F] transition hover:bg-yellow-300"
          >
            Join Waitlist
          </a>
          <a
            href="#features"
            className="rounded-full border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
          >
            See How It Works
          </a>
        </div>

        <div className="flex flex-wrap gap-6 text-sm text-gray-300">
          <span>✓ Verified campus users</span>
          <span>✓ Real-time trip tracking</span>
          <span>✓ Built-in SOS</span>
        </div>
      </div>

      <div className="flex items-center justify-center">
        <div className="relative w-[290px] rounded-[2.7rem] border border-white/20 bg-[#091433] p-3 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
          <div className="rounded-[2.2rem] bg-[#F8F7F4] p-4 text-[#0B1B3F]">
            <div className="mb-4 flex items-center justify-between text-xs text-gray-500">
              <span>9:41</span>
              <span>WalkingBuddy</span>
            </div>

            <div className="mb-4 rounded-3xl bg-[#0B1B3F] px-5 py-6 text-center text-white">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-yellow-400/20 text-yellow-300">
                🛡️
              </div>
              <h3 className="mb-2 text-2xl font-bold">WalkingBuddy</h3>
              <p className="mx-auto max-w-[180px] text-sm text-gray-300">
                Match with verified campus peers for safer nighttime walks.
              </p>
              <a
                href="#waitlist"
                className="mt-5 block w-full rounded-full bg-yellow-400 px-4 py-3 font-semibold text-[#0B1B3F]"
              >
                Get Started
              </a>
            </div>

            <div className="mb-4">
              <h4 className="mb-3 text-sm font-semibold text-gray-500">
                QUICK ACTIONS
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="#features"
                  className="rounded-2xl bg-yellow-400 px-4 py-4 text-center text-sm font-semibold text-[#0B1B3F] shadow-sm"
                >
                  Find a Buddy
                </a>
                <a
                  href="#features"
                  className="rounded-2xl bg-[#0B1B3F] px-4 py-4 text-center text-sm font-semibold text-white shadow-sm"
                >
                  Offer a Walk
                </a>
              </div>
            </div>

            <div>
              <h4 className="mb-3 text-sm font-semibold text-gray-500">
                NEARBY BUDDIES
              </h4>
              <div className="space-y-3">
                {[
                  ["Alex M.", "Morewood • 0.2 mi"],
                  ["Priya S.", "Heading to Resnik • 0.3 mi"],
                  ["Jordan K.", "Heading to Fifth Ave • 0.6 mi"],
                ].map(([name, route]) => (
                  <div
                    key={name}
                    className="flex items-center justify-between rounded-2xl bg-white p-3 shadow-sm"
                  >
                    <div>
                      <p className="font-semibold">{name}</p>
                      <p className="text-xs text-gray-500">{route}</p>
                    </div>
                    <a
                      href="#waitlist"
                      className="rounded-full bg-yellow-400 px-4 py-2 text-xs font-semibold text-[#0B1B3F]"
                    >
                      Walk
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}