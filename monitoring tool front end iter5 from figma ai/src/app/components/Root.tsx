import React, { useState, useEffect, useRef } from 'react';
import { Outlet, NavLink } from 'react-router';
import { Database, LayoutDashboard, BarChart3, Sun, Moon } from 'lucide-react';
import { cn } from '../utils';
import { useTheme } from 'next-themes';
import { motion, AnimatePresence } from 'motion/react';

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [ripple, setRipple] = useState<{ x: number; y: number; active: boolean } | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const handleToggle = () => {
    const btn = buttonRef.current;
    if (btn) {
      const rect = btn.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      setRipple({ x, y, active: true });

      // Small delay so the overlay is visible before theme switches
      setTimeout(() => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
      }, 80);

      // Remove ripple after animation completes
      setTimeout(() => {
        setRipple(null);
      }, 700);
    } else {
      setTheme(theme === 'dark' ? 'light' : 'dark');
    }
  };

  const isDark = theme === 'dark';

  return (
    <>
      {/* Full-screen circular ripple overlay that expands from the button */}
      <AnimatePresence>
        {ripple?.active && (
          <motion.div
            key="theme-ripple"
            className="fixed inset-0 z-[9999] pointer-events-none"
            style={{
              background: isDark
                ? 'radial-gradient(circle, #f8fafc 0%, #f1f5f9 100%)'
                : 'radial-gradient(circle, #0B0F19 0%, #0f172a 100%)',
              clipPath: `circle(0% at ${ripple.x}px ${ripple.y}px)`,
            }}
            animate={{
              clipPath: [
                `circle(0% at ${ripple.x}px ${ripple.y}px)`,
                `circle(160% at ${ripple.x}px ${ripple.y}px)`,
              ],
            }}
            transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
          />
        )}
      </AnimatePresence>

      <button
        ref={buttonRef}
        onClick={handleToggle}
        className="relative p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors overflow-hidden"
        aria-label="Toggle theme"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={theme}
            initial={{ y: -16, opacity: 0, rotate: -45 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: 16, opacity: 0, rotate: 45 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </motion.div>
        </AnimatePresence>
      </button>
    </>
  );
}

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#0B0F19]">
      <div className="max-w-md w-full p-8 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 text-center">
        <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/20">
          <Database className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Data Pipeline Monitor</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-8">Sign in to monitor your data pipelines</p>
        <button
          onClick={onLogin}
          className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors mb-4"
        >
          Single Sign-On (SSO)
        </button>
        <button
          onClick={onLogin}
          className="w-full py-3 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-xl font-medium transition-colors"
        >
          Standard Login
        </button>
      </div>
    </div>
  );
}

export default function Root() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return <LoginScreen onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0F19] text-slate-900 dark:text-slate-50 font-sans selection:bg-blue-500/30">
      
      {/* Minimal Top Navigation Bar */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          <div className="flex items-center gap-8 h-full">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                <Database className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg tracking-tight hidden sm:block">Data Pipeline Monitor</span>
            </div>

            <nav className="flex items-center h-full gap-2">
              <NavLink 
                to="/"
                className={({ isActive }) => cn(
                  "flex items-center gap-2 h-full px-4 border-b-2 text-sm font-medium transition-colors",
                  isActive 
                    ? "border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400" 
                    : "border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                )}
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </NavLink>
              <NavLink 
                to="/metrics"
                className={({ isActive }) => cn(
                  "flex items-center gap-2 h-full px-4 border-b-2 text-sm font-medium transition-colors",
                  isActive 
                    ? "border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400" 
                    : "border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                )}
              >
                <BarChart3 className="w-4 h-4" />
                Metrics
              </NavLink>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <div className="relative group">
              <button className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center border border-slate-300 dark:border-slate-700 hover:ring-2 hover:ring-blue-500 transition-all cursor-pointer">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">OP</span>
              </button>
              <div className="absolute right-0 top-full pt-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-lg p-2">
                  <button 
                    onClick={() => setIsAuthenticated(false)}
                    className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors text-rose-500 hover:text-rose-600 dark:text-rose-400 dark:hover:text-rose-300 font-medium"
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
