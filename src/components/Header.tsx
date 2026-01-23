import React from "react";

const Header = () => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/50 glass-panel shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ios-blue text-white shadow-lg shadow-ios-blue/30">
            <span className="text-xl font-bold">A</span>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-ios-blue">
              Cardio AI
            </p>
            <h1 className="text-lg font-bold tracking-tight text-text-primary">
              Klinik portal
            </h1>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden items-center gap-2 sm:flex">
            <span className="h-2 w-2 rounded-full bg-medical-green shadow-[0_0_8px_rgba(59,198,184,0.6)]"></span>
            <span className="text-xs font-semibold text-text-muted">Tizim faol</span>
          </div>
          <div className="h-6 w-[1px] bg-white/40"></div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs font-bold text-text-primary">Dr. Malika</p>
              <p className="text-[10px] text-text-muted">Ichki kasalliklar</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-white/60 border-2 border-white shadow-sm overflow-hidden">
              <div className="h-full w-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center text-xs font-bold text-ios-blue">
                DA
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
