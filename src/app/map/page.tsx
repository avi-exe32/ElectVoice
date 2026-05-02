import MapView from "@/components/MapView";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function MapPage() {
  return (
    <main className="min-h-screen flex flex-col items-center bg-gray-50 pb-20">
      <div className="w-full bg-navy text-white py-12 px-6 text-center relative z-10">
        <Link href="/" className="absolute top-6 left-6 flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
          <ArrowLeft size={20} /> Back to Home
        </Link>
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 mt-8 md:mt-0">Interactive Electoral Map</h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Explore political trends, historical data, and election info across the United States.
        </p>
      </div>
      
      <div className="w-full max-w-7xl mx-auto -mt-6">
        <MapView />
      </div>
    </main>
  );
}
