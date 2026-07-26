import React, { useState } from 'react';
import { X, Send, Sparkles, CheckCircle } from 'lucide-react';
import { BRAND_DATA } from '../../data/brand';

interface ContactModalProps {
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '$50k - $100k',
    service: 'Brand Identity',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-[9000] flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-2xl overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#09090b] border border-zinc-800 rounded-3xl p-8 md:p-12 shadow-2xl my-auto text-white">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 rounded-full bg-zinc-800 text-white flex items-center justify-center hover:bg-[#ff3b00] hover:text-black transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-12 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#ff3b00]/10 border border-[#ff3b00] text-[#ff3b00] flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="font-display text-4xl font-extrabold tracking-tighter uppercase text-white">
              INQUIRY RECEIVED.
            </h3>
            <p className="text-sm font-sans text-zinc-400 max-w-md mx-auto">
              Our executive creative directors will review your project scope and respond within 24 hours.
            </p>
            <button
              onClick={onClose}
              className="px-8 py-3 bg-[#ff3b00] text-black font-display font-extrabold text-xs tracking-widest uppercase rounded-full"
            >
              RETURN TO EXPERIENCE
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-xs font-mono text-[#ff3b00] uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>INITIATE PROJECT BRIEF</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tighter uppercase text-white">
                START A CONVERSATION
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-zinc-400 uppercase mb-2">YOUR NAME *</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Jean Dupont"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#ff3b00]"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-400 uppercase mb-2">EMAIL ADDRESS *</label>
                <input
                  required
                  type="email"
                  placeholder="jean@brand.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#ff3b00]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-zinc-400 uppercase mb-2">SERVICE FOCUS</label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#ff3b00]"
                >
                  <option>Brand Identity</option>
                  <option>Digital Experience / WebGL</option>
                  <option>Visual System & Motion</option>
                  <option>Creative Development</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-400 uppercase mb-2">PROJECT BUDGET</label>
                <select
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#ff3b00]"
                >
                  <option>$25k - $50k</option>
                  <option>$50k - $100k</option>
                  <option>$100k - $250k</option>
                  <option>$250k+</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-zinc-400 uppercase mb-2">PROJECT SUMMARY</label>
              <textarea
                rows={4}
                placeholder="Tell us about your brand vision, launch timeline, and objectives..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#ff3b00]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#ff3b00] text-black font-display font-extrabold text-xs tracking-widest uppercase rounded-xl flex items-center justify-center space-x-2 hover:bg-white transition-colors"
            >
              <span>SEND INQUIRY TO ATELIER</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
