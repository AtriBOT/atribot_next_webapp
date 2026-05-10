import Header from "./components/header";
import Footer from "./components/footer";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <Header />
      <main className="min-h-screen py-5 md:py-10">
        {children}
      </main>
      <Footer />
    </div>
  );
}