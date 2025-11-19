import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Make from './components/Make';
import Benefits from './components/Benefits';
import Pricing from './components/Pricing';
import Faq from './components/Faq';
import Blog from './components/Blog';
import Footer from './components/Footer';
import './App.css'

function App() {
  return (
    <div className='background-fixed'>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Make />
        <Benefits />
        <Pricing />
        <Faq />
        <Blog />
      </main>
      <Footer />
    </div>
  );
}

export default App;