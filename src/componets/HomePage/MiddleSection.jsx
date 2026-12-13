import Link from "next/link";

const NEWS_API_BASE = "https://openapi.programming-hero.com/api/news/category";

function formatPublishedDate(value) {
  if (!value) return "Date unavailable";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

async function getNews(categoryId) {
  try {
    const response = await fetch(`${NEWS_API_BASE}/${categoryId}`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) return { news: [], error: true };

    const result = await response.json();
    if (!result.status || !Array.isArray(result.data)) {
      return { news: [], error: true };
    }

    return { news: result.data, error: false };
  } catch {
    return { news: [], error: true };
  }
}

function NewsCard({ article, categoryLabel, featured = false }) {
  const image = article.thumbnail_url || article.image_url;
  const author = article.author?.name || "Unknown author";

  return (
    <article
      className={`overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-md ${
        featured ? "" : "sm:flex"
      }`}
    >
      {image ? (
        <img
          src={image}
          alt=""
          loading={featured ? "eager" : "lazy"}
          className={`${
            featured
              ? "h-52 w-full sm:h-64"
              : "h-48 w-full sm:h-36 sm:w-44 sm:shrink-0"
          } object-cover bg-slate-100`}
        />
      ) : (
        <div
          aria-hidden="true"
          className={`${
            featured
              ? "h-52 sm:h-64"
              : "h-48 sm:h-36 sm:w-44 sm:shrink-0"
          } bg-gradient-to-br from-blue-100 via-slate-100 to-indigo-100`}
        />
      )}

      <div className={`p-5 ${featured ? "sm:p-6" : "flex min-w-0 flex-1 flex-col justify-center"}`}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
          <span className="font-semibold text-blue-700">{categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.author?.published_date || undefined}>
            {formatPublishedDate(article.author?.published_date)}
          </time>
        </div>
        <h3 className={`mt-2 font-bold leading-snug text-slate-900 ${featured ? "text-xl sm:text-2xl" : "text-base"}`}>
          {article.title || "Untitled story"}
        </h3>
        <p className={`mt-2 text-sm leading-6 text-slate-600 ${featured ? "line-clamp-3" : "line-clamp-2"}`}>
          {article.details || "No story details are available."}
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
          <span>By <span className="font-semibold text-slate-700">{author}</span></span>
          <span>{Number(article.total_view || 0).toLocaleString()} views</span>
        </div>
        <Link
          href={`/news/${article._id}`}
          className="mt-4 inline-flex w-fit items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Read more <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

const MiddleSection = async ({ categoryId = "0", categoryName = "All News" }) => {
  const { news, error } = await getNews(categoryId);

  return (
    <section
      aria-labelledby="latest-heading"
      className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-100 pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
            Stay informed
          </p>
          <h2
            id="latest-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-slate-900"
          >
            {categoryName}
          </h2>
        </div>
        <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
          {news.length} {news.length === 1 ? "story" : "stories"}
        </span>
      </div>

      {error ? (
        <div role="status" className="my-6 rounded-2xl bg-amber-50 px-5 py-8 text-center">
          <h3 className="font-semibold text-slate-800">News is temporarily unavailable</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Please refresh the page in a little while to load the latest stories.
          </p>
        </div>
      ) : news.length === 0 ? (
        <div className="my-6 rounded-2xl bg-slate-50 px-5 py-8 text-center text-sm text-slate-600">
          No stories were found in this category.
        </div>
      ) : (
        <div className="my-5 space-y-4">
          {news.map((article, index) => (
            <NewsCard
              key={article._id || `${article.title}-${index}`}
              article={article}
              categoryLabel={categoryName === "All News" ? "News" : categoryName}
              featured={index === 0}
            />
          ))}
        </div>
      )}

      <p className="text-center text-xs text-slate-400">
        Curated for readers who want the full story.
      </p>
    </section>
  );
};

export default MiddleSection;
