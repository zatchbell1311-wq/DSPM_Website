import './App.css';
import Hero from './components/Hero';
import Problem from './components/Problem';
import CoreIdea from './components/CoreIdea';
import Pipeline from './components/Pipeline';
import MemoryDemo from './components/MemoryDemo';
import CriticalInfo from './components/CriticalInfo';
import Results from './components/Results';
import Baselines from './components/Baselines';
import Honesty from './components/Honesty';
import Resources from './components/Resources';
import NpmPackage from './components/NpmPackage';
import Walkthrough from './components/Walkthrough';
import PosterSection from './components/PosterSection';
import ReviewBanner from './components/ReviewBanner';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <main id="main-content">
        <Hero />
        <Problem />
        <CoreIdea />
        <Pipeline />
        <MemoryDemo />
        <CriticalInfo />
        <Results />
        <Baselines />
        <Honesty />
        <Resources />
        <NpmPackage />
        <Walkthrough />
        <PosterSection />
        <ReviewBanner />
      </main>
      <Footer />
    </>
  );
}
