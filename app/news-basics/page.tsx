import type { NewsResponse } from "../types/news";

async function getNews(): Promise<NewsResponse> {
  const apiKey = process.env.NEWS_API_KEY;
  const response = await fetch(
    `https://newsapi.org/v2/top-headlines?country=us&apiKey=${apiKey}`
  );
  return response.json();
}

export default async function NewsBasicsPage() {
  const data = await getNews();

  console.log(data.status);
  console.log(data.totalResults);
  console.log(data.articles.length);
  console.log(data.articles[3].title);

  return <h1>News Basics</h1>;
}  