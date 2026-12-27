import SubjectLandingPage from "../components/SubjectLandingPage";

const categories = [
  { name: "Linear Algebra", slug: "liner-algebra" },
  { name: "Geometry", slug: "geometry" },
  { name: "Trigonometry", slug: "trigonometry" },
  { name: "Calculus", slug: "calculus" },
  { name: "Statistics", slug: "statistics" },
];

export default async function MathematicsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { category } = await searchParams;

  return (
    <SubjectLandingPage
      pathname="/mathematics"
      title="Explore"
      highlightedTitle="Mathematics"
      description="Explore mathematics topics including algebra, geometry, and more."
      categories={categories}
      activeCategory={typeof category === "string" ? category : undefined}
    />
  );
}