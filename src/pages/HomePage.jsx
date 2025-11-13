import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Certificates from '../components/Certificates';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import Chatbot from '../components/Chatbot';

const HomePage = () => {
  const [user, setUser] = useState(null);
  const [certificates, setCertificates] = useState([]);
  const [tools, setTools] = useState([]);
  const [assets, setAssets] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/db.json');
        const data = await response.json();
        setUser(data.user);
        setCertificates(data.certificates);
        setTools(data.tools);
        setAssets(data.assets);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="bg-slate-950 text-slate-100 selection:bg-cyan-300 selection:text-slate-900">
      <Navbar />
      <main>
        {user && <Hero user={user} />}
        {assets.length > 0 && user && <About images={assets.map(asset => asset.path)} user={user} />}
        <Projects />
        {tools.length > 0 && <Skills tools={tools} />}
        {certificates.length > 0 && <Certificates certificates={certificates} />}
        {user && <Contact user={user} />}
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default HomePage;
