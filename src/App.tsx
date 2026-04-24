/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import Services from './components/sections/Services';
import About from './components/sections/About';
import Facilities from './components/sections/Facilities';
import Caskets from './components/sections/Caskets';
import Contact from './components/sections/Contact';
import Footer from './components/layout/Footer';
import ConfiguratorModal from './components/ui/ConfiguratorModal';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-gold/30 selection:text-brand-dark">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Caskets />
        <Facilities />
        <Contact />
      </main>
      <Footer />
      <ConfiguratorModal />
    </div>
  );
}

