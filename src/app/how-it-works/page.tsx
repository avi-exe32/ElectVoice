import ExplainerSection from "@/components/ExplainerSection";
import ProgressBar from "@/components/ProgressBar";
import Link from "next/link";
import { ArrowLeft, Users, FileSignature, Landmark, Vote } from "lucide-react";

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen flex flex-col items-center bg-gray-50 pb-20 relative">
      <ProgressBar />
      
      <div className="w-full bg-navy text-white py-20 px-6 text-center relative mb-12">
        <Link href="/" className="absolute top-6 left-6 flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
          <ArrowLeft size={20} /> Back to Home
        </Link>
        <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 mt-8 md:mt-0">How Elections Work</h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
          The democratic process can seem complicated, but it breaks down into a few clear steps. 
          Here's everything you need to know about how leaders are chosen.
        </p>
      </div>
      
      <div className="w-full max-w-4xl px-4">
        <ExplainerSection 
          title="Who Can Vote?"
          icon={<Users size={32} />}
          content="In the United States, you can vote in federal, state, and local elections if you are a U.S. citizen, meet your state's residency requirements, are 18 years old on or before Election Day, and are registered to vote."
          moreInfo="Some states have additional restrictions, particularly for individuals with felony convictions. However, laws vary widely by state—in some states, voting rights are restored automatically after release, while in others, it requires a formal process. Always check your specific state's laws."
          chatbotPrompt="What are the specific voting requirements in my state?"
        />

        <ExplainerSection 
          title="How to Register"
          icon={<FileSignature size={32} />}
          content="Before you can vote, you must register. Every state except North Dakota requires voters to register. You can usually register online, by mail, or in person at your local election office or DMV."
          moreInfo="Deadlines to register vary by state. Some states allow 'Same-Day Voter Registration,' meaning you can register and vote at the same time on Election Day. Others require you to register up to 30 days before the election."
          chatbotPrompt="How can I check my voter registration status?"
        />

        <ExplainerSection 
          title="Types of Elections"
          icon={<Landmark size={32} />}
          content="Elections happen at three main levels: Federal (President, Congress), State (Governor, State Legislature), and Local (Mayor, City Council, School Board). Different elections happen in different years."
          moreInfo="General elections for federal offices occur in even-numbered years. 'Midterm' elections happen near the midpoint of a president's four-year term. Local elections often happen in odd-numbered years ('off-year elections')."
          chatbotPrompt="What is the difference between a primary and a general election?"
        />

        <ExplainerSection 
          title="The Electoral College"
          icon={<Vote size={32} />}
          content="When you vote for President, you aren't actually voting directly for the candidate. You're voting for a slate of 'electors' who are pledged to vote for that candidate in the Electoral College."
          moreInfo="Each state gets a certain number of electors based on its total number of representatives in Congress (House members + 2 Senators). There are 538 total electoral votes, and a candidate needs 270 to win. Because of this system, a candidate can win the national popular vote but lose the Electoral College (and thus the presidency), which happened in 2000 and 2016."
          chatbotPrompt="Why was the Electoral College created?"
        />
      </div>
    </main>
  );
}
