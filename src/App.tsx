import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { TechStackGrid } from './components/TechStackGrid';
import { TeamSection } from './components/TeamSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-[#0A0714] text-slate-100 selection:bg-purple-600 selection:text-white bg-mesh">
      {/* Navigation */}
      <Navbar />

      {/* Main Content Flow: Hero -> Projects -> Tech Stack -> Team (Developers) */}
      <main>
        <HeroSection />
        <ProjectsSection />
        <TechStackGrid />
        <TeamSection />
      </main>

      {/* Footer / Contact */}
      <Footer />
    </div>
  );
}

export default App;
