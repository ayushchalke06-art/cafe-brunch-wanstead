import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Menu } from './components/Menu';
import { Reviews } from './components/Reviews';
import { About } from './components/About';
import { CateringForm } from './components/CateringForm';
import { Visit } from './components/Visit';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main>
        <Hero />
        <Menu />
        <Reviews />
        <About />
        <CateringForm />
        <Visit />
      </main>
      <Footer />
    </div>
  );
}

export default App;
