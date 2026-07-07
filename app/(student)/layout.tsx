
import Header from "../(user)/components/header";
import Footer from "../(user)/components/footer";
import LeftSidebar from "./components/left-sidebar";
import RightSidebar from "./components/right-sidebar";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white min-h-screen">
      <Header />
      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr_280px] gap-10  mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <aside>
          <LeftSidebar  />
        </aside>
        <main>
        {children}
        </main>
        <aside>
          <RightSidebar />
        </aside>
      </div>
      <Footer />
    </div>
  );
}