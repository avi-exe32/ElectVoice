import QuizCard from "@/components/QuizCard";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function QuizPage() {
  return (
    <main className="min-h-screen flex flex-col items-center bg-gray-50 pb-20">
      <div className="w-full bg-navy text-white py-16 px-6 text-center relative">
        <Link href="/" className="absolute top-6 left-6 flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
          <ArrowLeft size={20} /> Back to Home
        </Link>
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 mt-8 md:mt-0">Civic Knowledge Quiz</h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Test your understanding of the U.S. electoral system. How much do you really know?
        </p>
      </div>
      
      <div className="w-full mt-[-2rem] z-10 px-4">
        <QuizCard />
      </div>
    </main>
  );
}
