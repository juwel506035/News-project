

import { Suspense } from "react";
import LeftsitBar from "@/componets/HomePage/LeftsitBar";
import MiddleSection from "@/componets/HomePage/MiddleSection";
import RightSideBar from "@/componets/HomePage/RightSideBar";

const getCategories = async () => {
  const res = await fetch(
    "https://openapi.programming-hero.com/api/news/categories",
  );

  if (!res.ok) {
    throw new Error(`Failed to load news categories: ${res.status}`);
  }

  const response = await res.json();
  return response.data.news_category;
};

function HomeSkeleton() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)_260px]">
        <div className="h-80 animate-pulse rounded-2xl bg-slate-200" />
        <div className="h-96 animate-pulse rounded-2xl bg-slate-200" />
        <div className="h-64 animate-pulse rounded-2xl bg-slate-200" />
      </div>
    </main>
  );
}

async function HomeContent({ searchParams }) {
  const { category } = await searchParams;
  const selectedCategoryId = Array.isArray(category) ? category[0] : category;
  const requestedCategoryId = selectedCategoryId || "0";
  const categories = await getCategories();
  const activeCategoryId = categories.some(
    (item) => item.category_id === requestedCategoryId,
  )
    ? requestedCategoryId
    : "0";
  const activeCategory = categories.find(
    (category) => category.category_id === activeCategoryId,
  );

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid items-start gap-6 lg:grid-cols-[240px_minmax(0,1fr)_260px]">
        <LeftsitBar categories={categories} active_id={activeCategoryId} />
        <MiddleSection
          categoryId={activeCategoryId}
          categoryName={activeCategory?.category_name}
        />
        <RightSideBar />
      </div>
    </main>
  );
}

export default function Home({ searchParams }) {
  return (
    <Suspense fallback={<HomeSkeleton />}>
      <HomeContent searchParams={searchParams} />
    </Suspense>
  );
}
