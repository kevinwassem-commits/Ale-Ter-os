import React, { useState, useEffect, useRef } from 'react';

export const FadeInSection = ({ children, className = "" }: { children?: React.ReactNode, className?: string }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => setIsVisible(entry.isIntersecting));
    }, { threshold: 0.1 });
    
    if (domRef.current) observer.observe(domRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={domRef} className={`fade-up ${isVisible ? 'visible' : ''} ${className}`}>
      {children}
    </div>
  );
};