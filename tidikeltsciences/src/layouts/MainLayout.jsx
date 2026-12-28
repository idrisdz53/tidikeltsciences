import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';

export function MainLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <Navbar />
      <main className="mx-auto w-full max-w-[1120px] flex-1 px-4 pt-10 sm:px-8 sm:pt-14">
        {children}
      </main>
      <Footer />
    </div>
  );
}
