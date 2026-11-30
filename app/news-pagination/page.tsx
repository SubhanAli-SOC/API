"use client";

import { useEffect, useState } from "react";
import type { Article, NewsResponse } from "../types/news";

const PAGE_SIZE = 6;

export default function NewsPaginationPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [page, setPage] = useState<number>(1);
  const [totalResults, setTotalResults] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const totalPages = Math.ceil(totalResults / PAGE_SIZE);

  useEffect(() => {
    const loadNews = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `/api/news?page=${page}&pageSize=${PAGE_SIZE}`
        );
        const data: NewsResponse = await response.json();

        if (!response.ok) {
          throw new Error("Could not load news");
        }

        setArticles(data.articles);
        setTotalResults(data.totalResults);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    loadNews();
  }, [page]);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Top Headlines</h1>

      {error && <p className="text-red-600">{error}</p>}
      {loading && <p>Loading...</p>}

      <div className="grid gap-4 md:grid-cols-2">
        {articles.map((article) => (
          <article key={article.url} className="border rounded p-4">
            <h2 className="font-semibold">{article.title}</h2>
            <p className="text-sm text-gray-600">
              By {article.author ?? "Unknown"}
            </p>
          </article>
        ))}
      </div>

      <div className="flex items-center gap-4 mt-6">
        <button
          disabled={page <= 1 || loading}
          onClick={() => setPage((p) => p - 1)}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          Previous
        </button>

        <span>
          Page {page} of {totalPages || 1}
        </span>

        <button
          disabled={page >= totalPages || loading}
          onClick={() => setPage((p) => p + 1)}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </main>
  );
}