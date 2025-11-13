import React, { useState } from 'react';

const ContactForm = () => {
  const [formMessage, setFormMessage] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    const data = new FormData(form);
    const action = form.action;

    try {
      const response = await fetch(action, {
        method: 'POST',
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setFormMessage({ type: 'success', text: '✅ Thank you! Your message has been sent.' });
        form.reset();
      } else {
        setFormMessage({ type: 'error', text: 'Oops! Something went wrong.' });
      }
    } catch (error) {
      setFormMessage({ type: 'error', text: '⚠️ Network error, please try again.' });
    }
  };

  return (
    <div className="bg-slate-900/50 backdrop-blur border border-white/10 rounded-2xl p-8">
      <h3 className="text-2xl font-semibold mb-6 text-cyan-400">Send a Message</h3>
      <form id="contactForm" action="https://formspree.io/f/xgvzbrjk" method="POST" onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Name</label>
            <input type="text" name="name" required
                  className="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-lg 
                          focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent 
                          transition-all duration-300 text-slate-100 placeholder-slate-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
            <input type="email" name="email" required
                  className="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-lg 
                          focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent 
                          transition-all duration-300 text-slate-100 placeholder-slate-500" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Subject</label>
          <input type="text" name="subject" required
                className="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-lg 
                        focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent 
                        transition-all duration-300 text-slate-100 placeholder-slate-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Message</label>
          <textarea name="message" rows="5" required
                    className="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-lg 
                          focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent 
                          transition-all duration-300 text-slate-100 placeholder-slate-500 resize-none"></textarea>
        </div>
        <button type="submit" 
                className="w-full py-3 px-6 bg-gradient-to-r from-cyan-500 to-blue-500 
                      hover:from-cyan-400 hover:to-blue-400 text-slate-900 font-semibold 
                      rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25">
          <i className="fas fa-paper-plane mr-2"></i>
          Send Message
        </button>
        {formMessage && (
          <p className={`mt-4 text-center font-medium ${formMessage.type === 'success' ? 'text-green-400' : 'text-red-400'}`}>
            {formMessage.text}
          </p>
        )}
      </form>
    </div>
  );
};

export default ContactForm;
