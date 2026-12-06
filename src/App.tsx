import { HeroSection } from './components/HeroSection';
import { RESUME_DATA } from './data';

export function App() {
  return (
    <div className="min-h-screen bg-canvas text-ink transition-colors duration-300">
      <main className="mx-auto max-w-5xl space-y-8 px-6 py-10">
        <HeroSection data={RESUME_DATA.hero} />
      </main>
    </div>
  );
}

export default App;