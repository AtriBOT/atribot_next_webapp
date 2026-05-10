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
      <main className="min-h-screen py-12 md:py-16">
        {children}
      </main>
      <Footer />
    </div>
  );
}