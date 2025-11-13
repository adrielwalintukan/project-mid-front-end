import React from 'react';

const Skills = ({ tools }) => {
  return (
    <section id="skills" className="max-w-5xl mx-auto px-4 py-16">
      <h2 className="text-2xl font-bold mb-6">Tools & Technologies</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {tools.map(tool => (
          <div key={tool.name} className="flex flex-col items-center p-4 rounded-lg border border-white/10 bg-slate-800/50 hover:bg-slate-800/80 transition-all">
            <img src={tool.path} alt={tool.name} className="w-16 h-16 object-contain mb-4" />
            <span className="text-slate-300">{tool.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
