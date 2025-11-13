import React from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { Fade } from "react-awesome-reveal";
import ProfileCard from '../ProfileCard';

const HeroSection = ({ user }) => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-900 to-black opacity-70"></div>
      <div className="relative container mx-auto px-4 z-10">
        <Fade triggerOnce>
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            
            {/* Left Side: Intro Text */}
            <div className="md:w-1/2 text-center md:text-left">
              <Fade direction="down" triggerOnce>
                <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
                  Hi, I'm <span className="text-cyan-400">{user ? user.nama.split(' ')[0] : 'There'}</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-300 mb-8">
                  A passionate Front-End Developer crafting modern and responsive web experiences.
                </p>
                <ScrollLink 
                  to="about"
                  smooth={true}
                  duration={500}
                  className="bg-cyan-500 text-white font-bold py-3 px-8 rounded-full hover:bg-cyan-400 transition duration-300 ease-in-out transform hover:scale-105 cursor-pointer inline-block"
                >
                  Discover More
                </ScrollLink>
              </Fade>
            </div>

            {/* Right Side: Profile Card */}
            <div className="md:w-1/2 flex justify-center">
              <Fade direction="up" triggerOnce>
                <ProfileCard user={user} />
              </Fade>
            </div>

          </div>
        </Fade>
      </div>
    </section>
  );
};

export default HeroSection;
