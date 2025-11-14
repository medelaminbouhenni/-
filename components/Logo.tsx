import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`flex items-center gap-4 ${className}`}>
    <div className="w-14 h-14 flex-shrink-0">
        <svg viewBox="0 0 91 79" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <path d="M23.8281 79.1127C10.3981 79.1127 0 61.4127 0 39.5567C0 17.7007 10.3981 0 23.8281 0H41.5281V79.1127H23.8281Z" fill="#001E6C"/>
            <path d="M65.3562 79.1127C51.9262 79.1127 41.5281 61.4127 41.5281 39.5567C41.5281 17.7007 51.9262 0 65.3562 0H83.0562V79.1127H65.3562Z" fill="#001E6C"/>
            <path d="M90.8828 0H73.1828C59.7528 0 49.3547 17.7007 49.3547 39.5567C49.3547 61.4127 59.7528 79.1127 73.1828 79.1127H90.8828V0Z" fill="#001E6C"/>
            <path d="M90.8828 79.1127C80.9828 79.1127 74.3828 68.6127 74.3828 56.1127C74.3828 43.6127 80.9828 33.1127 90.8828 33.1127V79.1127Z" fill="#E8630A"/>
        </svg>
    </div>
    <div className="flex flex-col justify-center">
        <span className="text-2xl leading-tight font-bold text-brand-blue" style={{ fontFamily: 'Cairo, sans-serif' }}>شموع للإنتاج</span>
        <span className="text-base leading-tight font-semibold text-brand-blue" style={{ fontFamily: 'Inter, sans-serif' }}>Chomoe Production</span>
    </div>
  </div>
);

export default Logo;