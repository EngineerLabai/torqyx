"use client";

import { createContext, useContext } from "react";

export const ToolDateContext = createContext<string | null>(null);

export const useToolContextDate = () => useContext(ToolDateContext);
