"use client";

import { createContext, use, useEffect, useReducer } from "react";
import type { Listing } from "@/lib/mock-data";

type State = {
  items: Listing[];
  hydrated: boolean;
};

type Action =
  | { type: "toggle"; listing: Listing }
  | { type: "remove"; id: string }
  | { type: "restore"; listing: Listing }
  | { type: "clear" }
  | { type: "hydrate"; items: Listing[] };

const initialState: State = { items: [], hydrated: false };

function savedReducer(state: State, action: Action): State {
  switch (action.type) {
    case "toggle": {
      const alreadySaved = state.items.some((item) => item.id === action.listing.id);
      return {
        ...state,
        items: alreadySaved
          ? state.items.filter((item) => item.id !== action.listing.id)
          : [...state.items, action.listing],
      };
    }
    case "remove":
      return { ...state, items: state.items.filter((item) => item.id !== action.id) };
    case "restore": {
      const exists = state.items.some((item) => item.id === action.listing.id);
      return exists ? state : { ...state, items: [...state.items, action.listing] };
    }
    case "clear":
      return { ...state, items: [] };
    case "hydrate":
      return { items: action.items, hydrated: true };
    default:
      return state;
  }
}

type SavedItemsContextValue = {
  items: Listing[];
  isSaved: (id: string) => boolean;
  toggle: (listing: Listing) => void;
  remove: (id: string) => void;
  restore: (listing: Listing) => void;
  clear: () => void;
};

const SavedItemsContext = createContext<SavedItemsContextValue | null>(null);
const STORAGE_KEY = "campusmart:saved";

export function SavedItemsProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(savedReducer, initialState);

  // Read browser storage after mounting; it is not available during server rendering.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      const items = Array.isArray(parsed) ? (parsed as Listing[]) : [];
      dispatch({ type: "hydrate", items });
    } catch {
      dispatch({ type: "hydrate", items: [] });
    }
  }, []);

  // Do not overwrite saved data with the initial empty state before hydration finishes.
  useEffect(() => {
    if (!state.hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
  }, [state.items, state.hydrated]);

  const value: SavedItemsContextValue = {
    items: state.items,
    isSaved: (id) => state.items.some((item) => item.id === id),
    toggle: (listing) => dispatch({ type: "toggle", listing }),
    remove: (id) => dispatch({ type: "remove", id }),
    restore: (listing) => dispatch({ type: "restore", listing }),
    clear: () => dispatch({ type: "clear" }),
  };

  return <SavedItemsContext value={value}>{children}</SavedItemsContext>;
}

export function useSavedItems() {
  const context = use(SavedItemsContext);
  if (!context) {
    throw new Error("useSavedItems must be used inside <SavedItemsProvider>.");
  }
  return context;
}
