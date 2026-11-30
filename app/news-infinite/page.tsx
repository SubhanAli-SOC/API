"use client";

import { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import type { Article, NewsResponse } from "../types/news";

const PAGE_SIZE = 6;

export default function NewsInfinitePage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [page, setPage] = useState<number>(1);
  const [totalResults, setTotalResults] = useState<number>(0);
  const [error, setError] = useState<string>("");

  // First load
  useEffect(() => {
    const loadFirstPage = async () => {
      try {
        const response = await fetch(`/api/news?page=1&pageSize=${PAGE_SIZE}`);
        const data: NewsResponse = await response.json();
        if (!response.ok) throw new Error("Could not load news");

        setArticles(data.articles);
        setTotalResults(data.totalResults);
        setPage(1);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      }
    };

    loadFirstPage();
  }, []);

  // Next pages
  const loadMore = async () => {
    const nextPage = page + 1;

    try {
      const response = await fetch(
        `/api/news?page=${nextPage}&pageSize=${PAGE_SIZE}`
      );
      const data: NewsResponse = await response.json();
      if (!response.ok) throw new Error("Could not load more news");

      setArticles((prev) => prev.concat(data.articles));
      setPage(nextPage);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Top Headlines</h1>
      {error && <p className="text-red-600">{error}</p>}

      <InfiniteScroll
        dataLength={articles.length}
        next={loadMore}
        hasMore={articles.length < totalResults}
        loader={<p className="text-center py-4">Loading...</p>}
        endMessage={<p className="text-center py-4">No more articles</p>}
        style={{ overflow: "hidden" }}
      >
        <div className="grid gap-4 md:grid-cols-2">
          {articles.map((article, index) => (
            <article
              key={`${article.url}-${index}`}
              className="border rounded p-4"
            >
              <h2 className="font-semibold">{article.title}</h2>
              <p className="text-sm text-gray-600">
                By {article.author ?? "Unknown"}
              </p>
            </article>
          ))}
        </div>
      </InfiniteScroll>
    </main>
  );
}