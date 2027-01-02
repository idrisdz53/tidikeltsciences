import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { BackgroundVideo } from '@/components/ui/BackgroundVideo';
import { CursorMist } from '@/components/ui/CursorMist';

export function MainLayout({ children }) {
  return (
    <div className="relative isolate flex min-h-screen flex-col bg-canvas text-ink">
      <BackgroundVideo />
      <CursorMist />
      <Navbar />
      <main className="relative z-10 mx-auto w-full max-w-[1120px] flex-1 px-4 pt-10 sm:px-8 sm:pt-14">
        {children}
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
