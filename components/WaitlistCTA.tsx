"use client";

import { FormEvent, useState } from "react";

export default function WaitlistCTA() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("success");
      setMessage("You’re on the waitlist!");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error ? error.message : "Submission failed."
      );
    }
  }

  return (
    <section id="waitlist" className="bg-[#0B1B3F] py-24 text-white">
      <div className="mx-auto max-w-4xl px-6 text-center md:px-10">
        <h2 className="mb-4 text-4xl font-bold">
          Ready to Walk With Confidence?
        </h2>
        <p className="mx-auto mb-8 max-w-2xl text-lg leading-8 text-gray-300">
          Join the waitlist and be the first to bring WalkingBuddy to your
          campus.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mx-auto flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            placeholder="Enter your .edu email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-full border border-white/15 bg-white/10 px-5 py-4 text-white placeholder:text-gray-400 outline-none"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="rounded-full bg-yellow-400 px-7 py-4 font-semibold text-[#0B1B3F] transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "loading" ? "Joining..." : "Join Waitlist"}
          </button>
        </form>

        {message && (
          <p
            className={`mt-4 text-sm ${
              status === "success" ? "text-green-300" : "text-red-300"
            }`}
          >
            {message}
          </p>
        )}

        <p className="mt-4 text-sm text-gray-400">
          Free for students. No spam, ever.
        </p>
      </div>
    </section>
  );
}