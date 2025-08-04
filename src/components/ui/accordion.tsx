"use client";

import { useState, ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

interface AccordionItemProps {
  title: string;
  children: ReactNode;
  startOpen?: boolean;
}

export const AccordionItem = ({ title, children, startOpen = false }: AccordionItemProps) => {
  const [isOpen, setIsOpen] = useState(startOpen);

  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center py-4 text-lg font-semibold text-gray-800 focus:outline-none text-right"
      >
        <span>{title}</span>
        <ChevronDown
          className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`grid overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
            <div className="prose prose-p:text-gray-600 max-w-none pb-4">
                {children}
            </div>
        </div>
      </div>
    </div>
  );
};

interface AccordionProps {
    children: ReactNode;
}

export const Accordion = ({ children }: AccordionProps) => {
    return <div className="w-full">{children}</div>;
}
