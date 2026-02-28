"use client";

export default function BackgroundGlow() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-slate-50 dark:bg-black transition-colors duration-500">

      {/* purple glow */}
      <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] bg-purple-500 dark:bg-purple-600 rounded-full blur-[150px] opacity-20 dark:opacity-30 animate-pulse"></div>

      {/* blue glow */}
      <div className="absolute bottom-[-200px] right-[-200px] w-[600px] h-[600px] bg-blue-500 dark:bg-blue-600 rounded-full blur-[150px] opacity-20 dark:opacity-30 animate-pulse"></div>

      {/* moving gradient */}
      <div className="absolute inset-0 bg-gradient-to-tr from-purple-200/30 via-transparent to-blue-200/30 dark:from-purple-900/20 dark:via-black dark:to-blue-900/20 pointer-events-none"></div>
    </div>
  );
}
