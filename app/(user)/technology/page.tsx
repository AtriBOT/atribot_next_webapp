import SubjectLandingPage from "../components/SubjectLandingPage";

const categories = [
  { name: "Robotics", slug: "robotics" },
  { name: "Drones", slug: "drones" },
];

export default async function TechnologyPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { category } = await searchParams;

  return (
    <SubjectLandingPage
      pathname="/technology"
      title="Explore"
      highlightedTitle="Technology"
      description="Explore technology topics including robotics and drones."
      categories={categories}
      activeCategory={typeof category === "string" ? category : undefined}
    />
  );
}