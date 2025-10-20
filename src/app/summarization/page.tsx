"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";

export default function SummarizationPage() {
  const [text, setText] = useState(
    "This is a long text that needs to be summarized.",
  );
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!text.trim()) {
      setError("Please provide text to summarize.");
      return;
    }
    setIsLoading(true);
    setError("");
    setResult("");

    try {
      const response = await fetch("/api/summarization", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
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
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-purple-100">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 pb-16 pt-14">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-purple-500">
              05
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900 md:text-4xl">
              Abstractive Text Summarization
            </h1>
            <p className="mt-4 max-w-2xl text-base text-slate-600 md:text-lg">
              Generate a concise summary of a long input text.
            </p>
          </div>
          <Link
            href="/"
            className="hidden rounded-full border border-purple-200 bg-white px-4 py-2 text-sm font-medium text-purple-600 transition hover:border-purple-300 hover:text-purple-700 md:block"
          >
            ← Back home
          </Link>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-8 rounded-3xl border border-purple-100 bg-white/80 p-8 shadow-xl shadow-purple-100/40 backdrop-blur"
        >
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-slate-800">
              Text to Summarize
            </span>
            <textarea
              value={text}
              onChange={(event) => setText(event.target.value)}
              rows={8}
              className="w-full rounded-2xl border border-purple-100 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-100"
              placeholder="Enter the text you want to summarize"
            />
          </label>

          <div className="flex items-center justify-between gap-4">
            <Link
              href="/"
              className="md:hidden rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-medium text-purple-600"
            >
              ← Back
            </Link>
            <button
              type="submit"
              disabled={isLoading}
              className="ml-auto inline-flex items-center justify-center rounded-full bg-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:bg-purple-300"
            >
              {isLoading ? "Summarizing..." : "Summarize"}
            </button>
          </div>
        </form>

        {(error || result) && (
          <div className="rounded-3xl border border-purple-100 bg-white/90 p-8 shadow-inner shadow-purple-100/60 backdrop-blur">
            {error ? (
              <p className="text-sm font-medium text-rose-600">{error}</p>
            ) : (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-slate-900">
                  Summarization Result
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
