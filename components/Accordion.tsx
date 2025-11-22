import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface AccordionProps {
  title: string;
  content: string;
}

export const Accordion: React.FC<AccordionProps> = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-brand-primary/20">
      <button
        className="w-full py-4 px-2 flex justify-between items-center text-left focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-semibold text-brand-text/80">{title}</span>
        {isOpen ? <ChevronUp className="text-brand-dark" /> : <ChevronDown className="text-brand-primary" />}
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-40 opacity-100 pb-4' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="text-brand-text/70 px-2">{content}</p>
      </div>
    </div>
  );
};