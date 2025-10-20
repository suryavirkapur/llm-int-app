"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";

const languages = [
  "English",
  "Spanish",
  "French",
  "German",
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

export default function TranslationPage() {
  const [sourceLanguage, setSourceLanguage] = useState("English");
  const [targetLanguage, setTargetLanguage] = useState("Spanish");
  const [text, setText] = useState("Hello, how are you?");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!text.trim()) {
      setError("Please provide text to translate.");
      return;
    }
    setIsLoading(true);
    setError("");
    setResult("");

    try {
      const response = await fetch("/api/translation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text,
          sourceLanguage,
          targetLanguage,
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
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-green-100">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 pb-16 pt-14">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-green-500">
              04
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900 md:text-4xl">
              Multi-Language Text Translation
            </h1>
            <p className="mt-4 max-w-2xl text-base text-slate-600 md:text-lg">
              Translate text between a wide range of languages.
            </p>
          </div>
          <Link
            href="/"
            className="hidden rounded-full border border-green-200 bg-white px-4 py-2 text-sm font-medium text-green-600 transition hover:border-green-300 hover:text-green-700 md:block"
          >
            ← Back home
          </Link>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-8 rounded-3xl border border-green-100 bg-white/80 p-8 shadow-xl shadow-green-100/40 backdrop-blur"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-slate-800">
                Source Language
              </span>
              <select
                value={sourceLanguage}
                onChange={(event) => setSourceLanguage(event.target.value)}
                className="w-full rounded-2xl border border-green-100 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-100"
              >
                {languages.map((lang) => (
                  <option key={lang}>{lang}</option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-slate-800">
                Target Language
              </span>
              <select
                value={targetLanguage}
                onChange={(event) => setTargetLanguage(event.target.value)}
                className="w-full rounded-2xl border border-green-100 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-100"
              >
                {languages.map((lang) => (
                  <option key={lang}>{lang}</option>
                ))}
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-slate-800">
              Text to Translate
            </span>
            <textarea
              value={text}
              onChange={(event) => setText(event.target.value)}
              rows={4}
              className="w-full rounded-2xl border border-green-100 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-100"
              placeholder="Enter the text you want to translate"
            />
          </label>

          <div className="flex items-center justify-between gap-4">
            <Link
              href="/"
              className="md:hidden rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-medium text-green-600"
            >
              ← Back
            </Link>
            <button
              type="submit"
              disabled={isLoading}
              className="ml-auto inline-flex items-center justify-center rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-green-200 transition hover:bg-green-500 disabled:cursor-not-allowed disabled:bg-green-300"
            >
              {isLoading ? "Translating..." : "Translate"}
            </button>
          </div>
        </form>

        {(error || result) && (
          <div className="rounded-3xl border border-green-100 bg-white/90 p-8 shadow-inner shadow-green-100/60 backdrop-blur">
            {error ? (
              <p className="text-sm font-medium text-rose-600">{error}</p>
            ) : (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-slate-900">
                  Translation Result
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
