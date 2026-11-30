import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const page = Number(searchParams.get("page")) || 1;
  const pageSize = Number(searchParams.get("pageSize")) || 10;

  const apiKey = process.env.NEWS_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "NEWS_API_KEY is missing in .env.local" },
      { status: 500 }
    );
  }

  const url =
    `https://newsapi.org/v2/top-headlines?country=us` +
    `&page=${page}&pageSize=${pageSize}&apiKey=${apiKey}`;

  const response = await fetch(url, { cache: "no-store" });
  const data = await response.json();

  return NextResponse.json(data, { status: response.status });
}