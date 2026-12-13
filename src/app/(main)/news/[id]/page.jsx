import Link from "next/link";
import { notFound } from "next/navigation";

const NEWS_API_BASE = "https://openapi.programming-hero.com/api/news";

function formatPublishedDate(value) {
  if (!value) return "Date unavailable";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(date);
}

async function getNewsDetail(id) {
  try {
    const response = await fetch(`${NEWS_API_BASE}/${encodeURIComponent(id)}`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) return { article: null, error: true };

    const result = await response.json();
    if (!result.status) return { article: null, error: true };

    const article = Array.isArray(result.data) ? result.data[0] : result.data;
    return { article: article || null, error: false };
  } catch {
    return { article: null, error: true };
  }
}

export default async function NewsDetailsPage({ params }) {
  const { id } = await params;
  const { article, error } = await getNewsDetail(id);

  if (!article && !error) notFound();

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
      >
        <span aria-hidden="true">←</span> Back to news
      </Link>

      {error ? (
        <section
          role="status"
          className="rounded-2xl border border-amber-200 bg-amber-50 px-6 py-10 text-center"
        >
          <h1 className="text-xl font-bold text-slate-900">
            This story is temporarily unavailable
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Please try again in a little while.
          </p>
        </section>
      ) : (
        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {article.image_url || article.thumbnail_url ? (
            <img
              src={article.image_url || article.thumbnail_url}
              alt=""
              className="max-h-[520px] w-full bg-slate-100 object-cover"
            />
          ) : null}

          <div className="p-5 sm:p-9">
            <div className="flex flex-wrap items-center gap-2">
              {article.others_info?.is_trending ? (
                <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700">
                  Trending
                </span>
              ) : null}
              {article.others_info?.is_todays_pick ? (
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                  Today&apos;s pick
                </span>
              ) : null}
              <span className="text-sm font-semibold text-blue-700">
                {article.rating?.badge || "News"}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
              {article.title || "Untitled story"}
            </h1>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-slate-100 py-4">
              <div className="flex items-center gap-3">
                {article.author?.img ? (
                  <img
                    src={article.author.img}
                    alt=""
                    className="h-11 w-11 rounded-full bg-slate-100 object-cover"
                  />
                ) : null}
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {article.author?.name || "Unknown author"}
                  </p>
                  <time
                    dateTime={article.author?.published_date || undefined}
                    className="mt-0.5 block text-xs text-slate-500"
                  >
                    {formatPublishedDate(article.author?.published_date)}
                  </time>
                </div>
              </div>
              <div className="text-right text-sm text-slate-500">
                <p>
                  <span className="font-semibold text-slate-800">
                    {Number(article.total_view || 0).toLocaleString()}
                  </span>{" "}
                  views
                </p>
                {article.rating?.number ? (
                  <p className="mt-1">
                    Rating: <span className="font-semibold text-slate-800">{article.rating.number}</span>
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-7 whitespace-pre-line text-base leading-8 text-slate-700">
              {article.details || "No story details are available."}
            </div>
          </div>
        </article>
      )}
    </main>
  );
}
