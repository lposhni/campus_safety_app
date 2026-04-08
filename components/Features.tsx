const features = [
  {
    title: "Buddy Matching",
    desc: "Instantly match with verified students headed in the same direction.",
  },
  {
    title: "Live Location Sharing",
    desc: "Share your walk progress with trusted contacts in real time.",
  },
  {
    title: "Emergency SOS",
    desc: "Alert campus police and emergency contacts with one tap.",
  },
  {
    title: "University Verified",
    desc: "Sign up using your .edu email so every user is campus-verified.",
  },
  {
    title: "Privacy First",
    desc: "Only share the details needed to keep your walk safe and secure.",
  },
  {
    title: "Smart Availability",
    desc: "Choose whether you want to find a buddy or offer a walk.",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-[#F8F7F4] py-24 text-[#0B1B3F]">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-yellow-600">
            Features
          </p>
          <h2 className="mb-4 text-4xl font-bold">
            Safety That Fits Your Campus Life
          </h2>
          <p className="text-gray-600">
            Built around the exact behaviors students already use — but made
            faster, more trusted, and more proactive.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-100 text-xl">
                ✦
              </div>
              <h3 className="mb-3 text-xl font-semibold">{feature.title}</h3>
              <p className="leading-7 text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}