import Link from "next/link";
import { ArrowRight, BookOpen, Clock, HelpCircle, MapPin } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center">
      {/* Navigation */}
      <nav className="w-full bg-navy text-white px-6 py-4 flex items-center justify-between sticky top-0 z-50 shadow-md">
        <div className="font-serif text-2xl font-bold tracking-wide">ElectVoice</div>
        <div className="hidden lg:flex gap-4 text-sm font-medium flex-wrap justify-center items-center">
          <Link href="/how-it-works" className="hover:text-amber transition-colors">How It Works</Link>
          <Link href="/timeline" className="hover:text-amber transition-colors">Timeline</Link>
          <Link href="/map" className="hover:text-amber transition-colors text-amber">Map</Link>
          <Link href="/simulator" className="hover:text-amber transition-colors text-amber">Simulator</Link>
          <Link href="/news" className="hover:text-amber transition-colors text-amber">Live News</Link>
          <Link href="/global" className="hover:text-amber transition-colors text-amber">Global Compare</Link>
          <Link href="/matcher" className="hover:text-amber transition-colors text-pink-400">Candidate Matcher</Link>
          <Link href="/election-night" className="hover:text-amber transition-colors text-pink-400">Election Night</Link>
          <Link href="/id-check" className="bg-amber/20 text-amber px-3 py-1 rounded-full border border-amber hover:bg-amber hover:text-navy transition-colors font-bold">ID Analyzer</Link>
          <Link href="/quiz" className="hover:text-amber transition-colors">Quiz</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="w-full bg-navy text-white flex flex-col lg:flex-row items-center justify-between py-24 px-8 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at center, #F5A623 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        
        <div className="flex-1 max-w-2xl z-10 text-left">
          <h1 className="font-serif text-5xl md:text-7xl font-extrabold leading-tight">
            Understand How Elections Work
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-300">
            Your friendly, non-partisan guide to navigating the democratic process. Learn, engage, and make your voice heard through interactive simulations.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/how-it-works" className="bg-amber text-navy font-bold px-8 py-4 rounded-full flex items-center gap-2 hover:bg-yellow-400 transition-colors shadow-lg">
              Start Exploring <ArrowRight size={20} />
            </Link>
            <Link href="/simulator" className="bg-white/10 backdrop-blur-md text-white font-bold px-8 py-4 rounded-full flex items-center gap-2 hover:bg-white/20 transition-colors border border-white/20">
              Build a Ballot
            </Link>
          </div>
        </div>

        <div className="flex-1 max-w-xl z-10 mt-16 lg:mt-0 lg:ml-12 relative">
          <div className="absolute inset-0 bg-amber opacity-20 blur-3xl rounded-full animate-pulse"></div>
          <img src="/hero_image.png" alt="Glowing Glassmorphism Ballot Box" className="w-full h-auto drop-shadow-2xl object-contain hover:scale-105 transition-transform duration-700 ease-in-out" />
        </div>
      </section>

      {/* Features Grid */}
      <section className="w-full max-w-7xl py-20 px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <FeatureCard 
          icon={<BookOpen size={32} className="text-amber" />}
          title="Candidate Matcher"
          description="Swipe through policy statements to find your political alignment."
          link="/matcher"
        />
        <FeatureCard 
          icon={<MapPin size={32} className="text-amber" />}
          title="Election Night Simulator"
          description="Build the road to 270 by toggling swing states on a live map."
          link="/election-night"
        />
        <FeatureCard 
          icon={<HelpCircle size={32} className="text-amber" />}
          title="ID Analyzer"
          description="Use AI to analyze an ID card and verify voting eligibility."
          link="/id-check"
        />
        <FeatureCard 
          icon={<BookOpen size={32} className="text-amber" />}
          title="Build Your Ballot"
          description="A multi-step simulated voting experience."
          link="/simulator"
        />
        <FeatureCard 
          icon={<MapPin size={32} className="text-amber" />}
          title="Interactive Map"
          description="Explore historical voting trends and data."
          link="/map"
        />
        <FeatureCard 
          icon={<Clock size={32} className="text-amber" />}
          title="Live News"
          description="AI-summarized news with partisan analysis."
          link="/news"
        />
        <FeatureCard 
          icon={<HelpCircle size={32} className="text-amber" />}
          title="Global Comparison"
          description="How does the US compare to the world?"
          link="/global"
        />
      </section>

      {/* Educational Video Section */}
      <section className="w-full bg-white py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy text-center mb-4">Learn Through Video</h2>
          <p className="text-center text-gray-500 mb-16 text-lg max-w-2xl mx-auto">
            Visual learner? We've curated the best educational videos explaining the complexities of the US election system.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-gray-50 p-4 rounded-3xl shadow-sm border border-gray-200">
              <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-inner">
                <iframe 
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/ok_VQ8I7g6I" 
                  title="How the Electoral College Works" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              </div>
              <h3 className="font-bold text-xl text-navy mt-6 px-4">How the Electoral College Works</h3>
              <p className="text-gray-500 px-4 pb-2 mt-2">A great visual breakdown by CGP Grey explaining the mechanics of the Electoral College system.</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-3xl shadow-sm border border-gray-200">
              <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-inner">
                <iframe 
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/W9H3gvnN468" 
                  title="Does your vote count? The Electoral College explained" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              </div>
              <h3 className="font-bold text-xl text-navy mt-6 px-4">The Electoral College Explained</h3>
              <p className="text-gray-500 px-4 pb-2 mt-2">Christina Greer breaks down the Electoral College in this beautiful animated TED-Ed video, explaining exactly how your vote counts.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function FeatureCard({ icon, title, description, link }: { icon: React.ReactNode, title: string, description: string, link: string }) {
  return (
    <Link href={link} className="flex flex-col items-center text-center p-8 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
      <div className="mb-4 p-4 bg-gray-50 rounded-full group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="font-serif text-xl font-bold text-navy mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </Link>
  );
}
