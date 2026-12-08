import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { AIProjects, ManualProjects } from "@/components/projects";
import { Certificates } from "@/components/certificates";
import { About, Contact, Footer } from "@/components/about-contact";
import { ChatWidget } from "@/components/chat";
import { Storm, SectionTracker } from "@/components/storm";
import { AchievementToast } from "@/components/achievements";
import { getAllRepoStats } from "@/lib/github";

export default async function Home() {
  const stats = await getAllRepoStats();
  return (
    <>
      <a href="#ia" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-brand-fg">
        Pular para o conteúdo
      </a>
      <Header />
      <main>
        <Hero />
        <AIProjects stats={stats} />
        <ManualProjects stats={stats} />
        <Certificates />
        <About />
        <Contact />
      </main>
      <Footer />
      <Storm />
      <ChatWidget />
      <AchievementToast />
      <SectionTracker />
    </>
  );
}
