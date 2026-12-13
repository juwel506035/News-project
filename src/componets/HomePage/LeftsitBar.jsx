import Link from "next/link";

const LeftsitBar = ({ categories, active_id = "0" }) => {
  return (
    <aside
      aria-labelledby="categories-heading"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
          Browse
        </p>
        <h2
          id="categories-heading"
          className="mt-1 text-lg font-bold text-slate-900"
        >
          News categories
        </h2>
      </div>
      <ul className="space-y-1.5">
        {categories.map((category) => {
          const isActive = active_id === category.category_id;

          return (
            <li key={category.category_id}>
              <Link
                href={
                  category.category_id === "0"
                    ? "/"
                    : `/?category=${category.category_id}`
                }
                aria-current={isActive ? "page" : undefined}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-left text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                }`}
              >
                {category.category_name}
                <span className="text-current" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
};

export default LeftsitBar;
