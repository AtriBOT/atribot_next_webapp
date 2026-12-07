import SubjectLandingPage from "../components/SubjectLandingPage";

const categories = [
  { name: "Electronics", slug: "electronics" },
  { name: "Mechanical", slug: "mechanical" },
];

export default async function EngineeringPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { category } = await searchParams;

  return (
    <SubjectLandingPage
      pathname="/engineering"
      title="Explore"
      highlightedTitle="Engineering"
      description="Explore engineering topics including electronics and mechanical design."
      categories={categories}
      activeCategory={typeof category === "string" ? category : undefined}
    />
  );
}