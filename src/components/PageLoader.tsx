import { useEffect, useState } from 'react';
import logo from '@/assets/logo.webp';

interface PageLoaderProps {
  onComplete: () => void;
}

const PageLoader = ({ onComplete }: PageLoaderProps) => {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setExiting(true);
      setTimeout(onComplete, 500);
    }, 1800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      className="page-loader"
      style={{
        transition: 'opacity 0.5s ease, transform 0.5s ease',
        opacity: exiting ? 0 : 1,
        pointerEvents: exiting ? 'none' : 'all',
      }}
    >
      {/* Logo mark */}
      <div
        className="flex items-center gap-2"
        style={{
          transition: 'transform 0.5s ease',
          transform: exiting ? 'scale(0.88)' : 'scale(1)',
        }}
      >
        <img src={logo} alt="Logo" className="w-10 h-10 object-contain" />
        <span className="font-bold text-xl tracking-tight text-foreground">Axiom</span>
      </div>

      {/* Progress bar */}
      <div className="loader-bar-track">
        <div className="loader-bar-fill" />
      </div>
    </div>
  );
};

export default PageLoader;
