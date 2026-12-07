import SubjectLandingPage from "../components/SubjectLandingPage";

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
      description="Explore our mathematics learning resources."
      categories={[]}
      activeCategory={typeof category === "string" ? category : undefined}
    />
  );
}