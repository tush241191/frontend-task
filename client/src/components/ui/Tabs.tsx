"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import clsx from "clsx";

interface TabsContextType {
  active: string;
  setActive: (value: string) => void;
}

const TabsContext = createContext<TabsContextType | null>(null);

export function Tabs({
  defaultValue,
  children,
  className,
}: {
  defaultValue: string;
  children: ReactNode;
  className?: string;
}) {
  const [active, setActive] = useState(defaultValue);

  return (
    <TabsContext.Provider value={{ active, setActive }}>
      <div className={className}>{children}</div>
    </TabsContext.Provider>
  );
}

export function TabsList({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "flex items-center border-b border-white/10 px-4",
        className
      )}
    >
      {children}
    </div>
  );
}

export function TabsTrigger({
  value,
  children,
  className,
}: {
  value: string;
  children: ReactNode;
  className?: string;
}) {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error("TabsTrigger must be inside <Tabs>");

  const isActive = ctx.active === value;

  return (
    <button
      onClick={() => ctx.setActive(value)}
      className={clsx(
        "relative pb-1 text-sm font-medium transition-colors w-max",
        isActive ? "text-green-400" : "text-gray-400 hover:text-gray-200",
        className
      )}
    >
      {children}

      {/* Underline */}
      <span
        className={clsx(
          "absolute -bottom-[1px] left-0 right-0 h-[2px] rounded-full transition-all",
          isActive ? "w-full bg-green-400" : "w-0 bg-transparent"
        )}
      />
    </button>
  );
}

export function TabsContent({
  value,
  children,
  className,
}: {
  value: string;
  children: ReactNode;
  className?: string;
}) {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error("TabsContent must be inside <Tabs>");

  if (ctx.active !== value) return null;

  return <div className={clsx("mt-4", className)}>{children}</div>;
}
