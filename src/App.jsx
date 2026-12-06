import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Principles from './sections/Principles';
import Programs from './sections/Programs';
import Gallery from './sections/Gallery';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />

      <main className="flex-grow">
        <Hero />
        <About />
        <Principles />
        <Programs />
        <Gallery />
      </main>

      <Footer />
    </div>
  );
}