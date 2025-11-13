import React from 'react';
import { Fade } from "react-awesome-reveal";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-4 text-center">
        <Fade triggerOnce>
          <h2 className="text-4xl font-bold mb-6 text-cyan-400">About Me</h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            I am a student with a deep interest in technology, especially in front-end development and data science. 
            I am passionate about creating intuitive, dynamic, and user-friendly interfaces. 
            I am always eager to learn new things and continuously improve my skills to create innovative and effective solutions.
          </p>
        </Fade>
      </div>
    </section>
  );
};

export default AboutSection;
