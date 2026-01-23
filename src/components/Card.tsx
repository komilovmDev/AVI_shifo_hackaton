import React from "react";

type CardProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
};

const Card = ({ title, children }: CardProps) => {
  return (
    <section className="glass-panel rounded-[24px] p-8 shadow-2xl relative overflow-hidden">
      {/* Decorative inner glow */}
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-ios-blue/5 blur-3xl"></div>
      
      <div className="relative z-10">
        <div className="mb-8 space-y-3">
          <h2 className="text-2xl font-bold tracking-tight text-text-primary">
            {title}
          </h2>
        </div>
        <div className="space-y-6">
          {children}
        </div>
      </div>
    </section>
  );
};

export default Card;
