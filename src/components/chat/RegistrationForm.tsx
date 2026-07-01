import React, { useState } from 'react';
import { Button } from '@/components/Button';
import { createConversation } from '@/lib/chat';

interface RegistrationFormProps {
  onRegister: (conversationId: string, clientName: string, welcomeMessage: string) => void;
}

export function RegistrationForm({ onRegister }: RegistrationFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{name?: string, phone?: string, email?: string}>({});

  const validate = () => {
    const newErrors: any = {};
    if (name.length < 2) newErrors.name = "Please enter your name";
    if (phone.length < 7) newErrors.phone = "Please enter a valid phone number";
    if (!/^\S+@\S+\.\S+$/.test(email)) newErrors.email = "Please enter a valid email address";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const welcome = `Hi ${name}! Thanks for reaching out. How can I help you today?`;
      const id = await createConversation(name, phone, email);
      onRegister(id, name, welcome);
    } catch (error) {
      console.error(error);
      setErrors({ email: "Something went wrong. Please try again." });
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#f3f3f3ff] w-full min-h-[100svh] flex items-center justify-center p-6">
      <div className="bg-white border border-gray-200 rounded-2xl p-8 max-w-[400px] w-full shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
        <h2 className="font-mondwest text-2xl text-dark-primary mb-2">Webric</h2>
        <p className="text-sm text-dark-primary/60 mb-6 font-neue">Before we start, tell us a little about yourself.</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div>
            <input
              type="text"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`w-full h-11 px-3.5 border rounded-lg text-sm font-neue focus:outline-none focus:border-dark-primary transition-colors ${errors.name ? 'border-red-500' : 'border-gray-200'}`}
              disabled={loading}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1 font-neue">{errors.name}</p>}
          </div>

          <div>
            <input
              type="tel"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={`w-full h-11 px-3.5 border rounded-lg text-sm font-neue focus:outline-none focus:border-dark-primary transition-colors ${errors.phone ? 'border-red-500' : 'border-gray-200'}`}
              disabled={loading}
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1 font-neue">{errors.phone}</p>}
          </div>

          <div>
            <input
              type="email"
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full h-11 px-3.5 border rounded-lg text-sm font-neue focus:outline-none focus:border-dark-primary transition-colors ${errors.email ? 'border-red-500' : 'border-gray-200'}`}
              disabled={loading}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1 font-neue">{errors.email}</p>}
          </div>

          <Button 
            variant="primary" 
            className="w-full h-11 mt-2 flex justify-center items-center" 
            disabled={loading}
          >
            {loading ? "Loading..." : "Start Chatting →"}
          </Button>
          
          <p className="text-xs text-dark-primary/40 text-center mt-4 font-neue">
            By continuing you agree this chat is with Webric only.
          </p>
        </form>
      </div>
    </div>
  );
}
