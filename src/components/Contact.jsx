import React from 'react';
import ContactForm from './ContactForm';
import ContactInfo from './ContactInfo';

const Contact = ({ user }) => {
  return (
    <section id="contact" className="py-20 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-blue-500/5"></div>
      
      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Connect</span>
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Ready to bring your ideas to life? I'm open for freelance, internships, and collaborative projects. 
            Let's create something amazing together with modern technology.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <ContactForm />
          {user && <ContactInfo user={user} />}
        </div>
      </div>
    </section>
  );
};

export default Contact;