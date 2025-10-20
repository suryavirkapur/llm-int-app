"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";

const languages = [
  "Hindi",
  "Punjabi",
  "Bengali",
  "Marathi",
  "Gujarati",
  "Tamil",
  "Telugu",
  "Kannada",
  "Malayalam",
  "Urdu",
];

const levels = [
  { value: "intimate", label: "Intimate" },
  { value: "casual", label: "Casual" },
  { value: "formal", label: "Formal" },
  { value: "professional", label: "Professional" },
];

export default function FormalityPage() {
  const [language, setLanguage] = useState("Hindi");
  const [formality, setFormality] = useState("formal");
  const [topic, setTopic] = useState(
    "Wishing prosperity and joy during Diwali celebrations",
  );
  const [audienceContext, setAudienceContext] = useState(
    "An elder relative visiting from another city",
  );
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!topic.trim() || !audienceContext.trim()) {
      setError("Please provide a topic and audience context.");
      return;
    }
    setIsLoading(true);
    setError("");
    setResult("");

    try {
      const response = await fetch("/api/formality", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          language,
          formality,
          topic,
          audienceContext,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Unknown error");
      }

      setResult(data.text);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-100">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 pb-16 pt-14">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-blue-500">
              01
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900 md:text-4xl">
              Controllable Formality &amp; Honorifics
            </h1>
            <p className="mt-4 max-w-2xl text-base text-slate-600 md:text-lg">
              Explore how the same message shifts tone across intimacy levels.
              Select a language and desired formality to generate respectful,
              culturally-aware phrasing.
            </p>
          </div>
          <Link
            href="/"
            className="hidden rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-medium text-blue-600 transition hover:border-blue-300 hover:text-blue-700 md:block"
          >
            ← Back home
          </Link>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-8 rounded-3xl border border-blue-100 bg-white/80 p-8 shadow-xl shadow-blue-100/40 backdrop-blur"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-slate-800">
                Language
              </span>
              <select
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
                className="w-full rounded-2xl border border-blue-100 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
              >
                {languages.map((lang) => (
                  <option key={lang}>{lang}</option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-slate-800">
                Formality level
              </span>
              <select
                value={formality}
                onChange={(event) => setFormality(event.target.value)}
                className="w-full rounded-2xl border border-blue-100 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
              >
                {levels.map((level) => (
                  <option key={level.value} value={level.value}>
                    {level.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-slate-800">
              Message topic
            </span>
            <textarea
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
              rows={2}
              className="w-full rounded-2xl border border-blue-100 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
              placeholder="Enter the key message you want to deliver"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-slate-800">
              Audience &amp; context
            </span>
            <textarea
              value={audienceContext}
              onChange={(event) => setAudienceContext(event.target.value)}
              rows={2}
              className="w-full rounded-2xl border border-blue-100 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
              placeholder="Describe who you are speaking to and the situation"
            />
          </label>

          <div className="flex items-center justify-between gap-4">
            <Link
              href="/"
              className="md:hidden rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600"
            >
              ← Back
            </Link>
            <button
              type="submit"
              disabled={isLoading}
              className="ml-auto inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-blue-300"
            >
              {isLoading ? "Generating…" : "Generate phrasing"}
            </button>
          </div>
        </form>

        {(error || result) && (
          <div className="rounded-3xl border border-blue-100 bg-white/90 p-8 shadow-inner shadow-blue-100/60 backdrop-blur">
            {error ? (
              <p className="text-sm font-medium text-rose-600">{error}</p>
            ) : (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-slate-900">
                  Suggested phrasing
                </h2>
                <pre className="whitespace-pre-wrap text-sm text-slate-700">
                  {result}
                </pre>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
