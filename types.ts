
import React from 'react';

export interface Value {
  name: string;
  icon: React.FC<{ className?: string }>;
}

// FIX: Define and export the Expert type to resolve import error in components/ExpertsSection.tsx.
export interface Expert {
  name: string;
  title: string;
  imageUrl: string;
}

// FIX: Define and export the Testimonial type to resolve import error in components/TestimonialsSection.tsx.
export interface Testimonial {
  name: string;
  quote: string;
  imageUrl: string;
}
