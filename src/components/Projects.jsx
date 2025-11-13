import React from 'react';

const Projects = () => {
  return (
    <section id="projects" className="max-w-5xl mx-auto px-4 py-16">
      <h2 className="text-2xl font-bold mb-6">Projects</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Project card example */}
        <article className="group relative overflow-hidden rounded-xl border border-white/10">
          <div className="h-40 bg-gradient-to-tr from-cyan-600 to-indigo-600"></div>
          <div className="p-4">
            <h3 className="font-semibold">Gemini Web Chat</h3>
            <p className="text-sm text-slate-400 mt-1">Chatbot based on Gemini API with chat UI.</p>
          </div>
          <div className="absolute inset-0 bg-black/70 translate-y-full group-hover:translate-y-0 transition p-4">
            <p className="text-slate-200 text-sm">
              Features: real-time chat, prompt memory, simple UI. Stack: Node.js, Express, Tailwind.
            </p>
          </div>
        </article>

        <article className="group relative overflow-hidden rounded-xl border border-white/10">
          <div className="h-40 bg-gradient-to-tr from-emerald-600 to-cyan-600"></div>
          <div className="p-4">
            <h3 className="font-semibold">Modern Portfolio</h3>
            <p className="text-sm text-slate-400 mt-1">Interactive portfolio website with animation effects.</p>
          </div>
          <div className="absolute inset-0 bg-black/70 translate-y-full group-hover:translate-y-0 transition p-4">
            <p className="text-slate-200 text-sm">Responsive, dark theme, lightweight performance.</p>
          </div>
        </article>

        <article className="group relative overflow-hidden rounded-xl border border-white/10">
          <div className="h-40 bg-gradient-to-tr from-fuchsia-600 to-rose-600"></div>
          <div className="p-4">
            <h3 className="font-semibold">Coming Soon™</h3>
            <p className="text-sm text-slate-400 mt-1">Slot for the next project.</p>
          </div>
          <div className="absolute inset-0 bg-black/70 translate-y-full group-hover:translate-y-0 transition p-4">
            <p className="text-slate-200 text-sm">Stay tuned for updates.</p>
          </div>
        </article>
      </div>
    </section>
  );
};

export default Projects;
