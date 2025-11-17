"use client";

import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/context/AuthContext";
import { PlannerProvider } from "@/context/PlannerContext";

export const AppProviders = ({ children }: { children: React.ReactNode }) => (
  <AuthProvider>
    <PlannerProvider>
      {children}
      <Toaster position="top-right" />
    </PlannerProvider>
  </AuthProvider>
);
