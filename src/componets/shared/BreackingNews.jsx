const headlines = [
    'Follow the latest headlines and developing stories.',
    'Independent journalism, trusted updates.',
    'Read the latest reports and top stories.',
    'Stay informed with the news that matters.',
];

const BreackingNews = () => {
    return (
        <section
            aria-label="Breaking news"
            className="mx-auto flex w-[calc(100%-2rem)] max-w-7xl items-center gap-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 sm:w-[calc(100%-3rem)] sm:px-6 lg:px-8"
        >
            <span className="inline-flex shrink-0 items-center gap-2 rounded-md bg-red-600 px-3 py-2 text-xs font-bold uppercase tracking-wider text-white">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-white" />
                Breaking News
            </span>
            <div className="min-w-0 flex-1 overflow-hidden">
                <span className="sr-only">Follow the latest headlines and developing stories.</span>
                <div aria-hidden="true" className="news-ticker-track flex w-max">
                    {[...headlines, ...headlines].map((headline, index) => (
                        <span
                            key={index}
                            className="shrink-0 whitespace-nowrap pr-12 text-sm font-medium text-slate-700"
                        >
                            {headline}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BreackingNews;