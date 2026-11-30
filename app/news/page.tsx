import type { NewsResponse } from "../types/news";

async function getNews(): Promise<NewsResponse> {
  const response = await fetch(
    `https://newsapi.org/v2/top-headlines?country=us&pageSize=10&apiKey=${process.env.NEWS_API_KEY}`,
    { next: { revalidate: 300 } }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch news");
  }
  return response.json();
}

export default async function NewsPage() {
  const data = await getNews();

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Top Headlines</h1>
      <p>Total results: {data.totalResults}</p>

      <div className="grid gap-4 md:grid-cols-2">
        {data.articles.map((article) => (
          <article key={article.url} className="border rounded p-4">
            {article.urlToImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={article.urlToImage}
                alt={article.title}
                className="w-full h-48 object-cover rounded"
              />
            ) : (
              <div className="w-full h-48 bg-gray-200 rounded flex items-center justify-center">
                No image
              </div>
            )}

            <h2 className="font-semibold mt-3">{article.title}</h2>
            <p className="text-sm text-gray-600">
              By {article.author ?? "Unknown"} on{" "}
              {new Date(article.publishedAt).toLocaleDateString()}
            </p>
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline"
            >
              Read more
            </a>
          </article>
        ))}
      </div>
    </main>
  );
}