import Navbar from "@/components/common/navbar";

export default function DefaultLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Our shared navigation header */}
      <Navbar />

      {/* This is where the changing page content gets rendered */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-6">{children}</main>
    </div>
  );
}
