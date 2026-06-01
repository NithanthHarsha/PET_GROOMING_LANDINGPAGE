import Navbar from "@/components/Navbar";
import Services from "@/components/Services";

export default function ServicesPage() {
  return (
    <div className="relative min-h-screen bg-[#F9F7F2] overflow-x-hidden flex flex-col justify-between">
      <Navbar />
      <main className="flex-grow py-8 lg:py-12">
        <Services />
      </main>
    </div>
  );
}
