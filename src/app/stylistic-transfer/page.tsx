"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";

const languages = [
  "Hindi",
  "Bengali",
  "Marathi",
  "Gujarati",
  "Tamil",
  "Telugu",
  "Kannada",
  "Malayalam",
  "English",
];

export default function StylisticTransferPage() {
  const [sourceLanguage, setSourceLanguage] = useState("English");
  const [targetLanguage, setTargetLanguage] = useState("Marathi");
  const [styleCue, setStyleCue] = useState(
    "Poetic newsletter voice with warm honorifics and sensory imagery",
  );
  const [contextNote, setContextNote] = useState(
    "The piece should celebrate a harvest gathering with gratitude and community spirit.",
  );
  const [sourceText, setSourceText] = useState(
    "The harvest festival brought the entire community together in joyous celebration, with neighbors sharing food, music, and stories late into the night.",
  );
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError("");
    setResult("");

    try {
      const response = await fetch("/api/stylistic-transfer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sourceLanguage,
          targetLanguage,
          styleCue,
          contextNote,
          sourceText,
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
              03
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900 md:text-4xl">
              Inter-language Stylistic Transfer
            </h1>
            <p className="mt-4 max-w-2xl text-base text-slate-600 md:text-lg">
              Remix tone, voice, and imagery across languages. Feed in your
              original passage and get a culturally-sensitive rendering in the
              target language, with stylistic notes.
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
                Source language
              </span>
              <select
                value={sourceLanguage}
                onChange={(event) => setSourceLanguage(event.target.value)}
                className="w-full rounded-2xl border border-blue-100 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
              >
                {languages.map((language) => (
                  <option key={language}>{language}</option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-slate-800">
                Target language
              </span>
              <select
                value={targetLanguage}
                onChange={(event) => setTargetLanguage(event.target.value)}
                className="w-full rounded-2xl border border-blue-100 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
              >
                {languages
                  .filter((language) => language !== sourceLanguage)
                  .map((language) => (
                    <option key={language}>{language}</option>
                  ))}
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-slate-800">
              Style direction
            </span>
            <textarea
              value={styleCue}
              onChange={(event) => setStyleCue(event.target.value)}
              rows={2}
              maxLength={300}
              className="w-full rounded-2xl border border-blue-100 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
              placeholder="Describe tone, register, pacing, or literary style"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-slate-800">
              Context guardrails
            </span>
            <textarea
              value={contextNote}
              onChange={(event) => setContextNote(event.target.value)}
              rows={2}
              maxLength={300}
              className="w-full rounded-2xl border border-blue-100 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
              placeholder="Add cultural or narrative constraints for the transfer"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-slate-800">
              Source passage
            </span>
            <textarea
              value={sourceText}
              onChange={(event) => setSourceText(event.target.value)}
              rows={5}
              maxLength={1000}
              className="w-full rounded-2xl border border-blue-100 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
              placeholder="Paste the text you want to transform"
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
              {isLoading ? "Transferring…" : "Transfer style"}
            </button>
          </div>
        </form>

        {(error || result) && (
          <div className="rounded-3xl border border-blue-100 bg-white/90 p-8 shadow-inner shadow-blue-100/60 backdrop-blur">
            {error ? (
              <div className="p-4 rounded-lg bg-red-50 border-l-4 border-red-400">
                <h3 className="text-sm font-semibold text-red-800 mb-1">
                  Error generating response
                </h3>
                <p className="text-sm text-red-700">{error}</p>
              </div>
            ) : (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-slate-900">
                  Transformed passage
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
