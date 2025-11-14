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
  return <div className={clsx("flex", className)}>{children}</div>;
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
        "flex-1 border-b border-transparent py-2 text-center text-sm font-medium transition",
        isActive
          ? "border-green-400 text-green-400"
          : "text-gray-400 hover:text-gray-200",
        className
      )}
    >
      {children}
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
