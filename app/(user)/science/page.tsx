import SubjectLandingPage from "../components/SubjectLandingPage";

const categories = [
  { name: "Physics", slug: "physics" },
  { name: "Chemistry", slug: "chemistry" },
  { name: "Biology", slug: "biology" },
];

export default async function SciencePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { category } = await searchParams;

  return (
    <SubjectLandingPage
      pathname="/science"
      title="Explore"
      highlightedTitle="Science"
      description="Discover science learning resources across physics, chemistry, and biology."
      categories={categories}
      activeCategory={typeof category === "string" ? category : undefined}
    />
  );
}