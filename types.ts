import React from 'react';

export interface Testimonial {
  id: number;
  name: string;
  age: number;
  text: string;
  image: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Feature {
  icon: React.ReactNode;
  text: string;
}