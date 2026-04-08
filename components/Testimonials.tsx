const testimonials = [
  {
    quote:
      "I used to dread leaving the library late at night. WalkingBuddy makes me feel way more comfortable.",
    name: "Priya K.",
    role: "Junior, Data Science",
  },
  {
    quote:
      "This feels much more proactive than traditional campus safety tools.",
    name: "Officer Torres",
    role: "Campus Police Liaison",
  },
  {
    quote:
      "Knowing everyone is verified through their university email makes a huge difference.",
    name: "Marcus D.",
    role: "Sophomore, Engineering",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-24 text-[#0B1B3F]">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-yellow-600">
            Testimonials
          </p>
          <h2 className="mb-4 text-4xl font-bold">
            Students Already Feel Safer
          </h2>
          <p className="text-gray-600">
            Early feedback shows strong demand for a centralized, trusted
            walking safety solution.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl border border-gray-200 bg-[#F8F7F4] p-7 shadow-sm"
            >
              <div className="mb-4 text-yellow-500">★★★★★</div>
              <p className="mb-6 leading-7 text-gray-700">“{item.quote}”</p>
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-gray-500">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}