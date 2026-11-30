import Navbar from './Navbar';
import Footer from './Footer';

/**
 * Minimal single-page shell wrapping the navigation bar, main sections, and footer.
 */
export default function Layout({ children }) {
  return (
      <div className="flex min-h-screen flex-col bg-[#F5F1E9] text-[#252A2C]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
      );
}
