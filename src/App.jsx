import { useState } from 'react';
import ClubPreloader from './components/ClubPreloader';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import About from './components/About';
import Disciplines from './components/Disciplines';
import TrainingCarousel from './components/TrainingCarousel';
import Memberships from './components/Memberships';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <main className="bg-[#050505] min-h-screen text-white relative cursor-none selection:bg-red-600 selection:text-white">
      {/* Cinematic Preloader */}
      {loading && <ClubPreloader onComplete={() => setLoading(false)} />}

      {/* Global Mouse Hover Effects & Spotlight across ALL sections */}
      <CustomCursor />

      {/* Iron Round club sections */}
      <Hero />
      <About />
      <Disciplines />
      <TrainingCarousel />
      <Memberships />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;
