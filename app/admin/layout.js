// Nested inside the root layout, so it must not render its own <html>/<body>.
export const metadata = {
  title: "Beheer | Albazar Autoservice",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return <div className="min-h-screen scroll-smooth bg-[#0f0f0f] text-white">{children}</div>;
}
