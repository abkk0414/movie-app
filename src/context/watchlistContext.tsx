import React, { useContext, useCallback } from "react";
import { useLocalStorage } from "usehooks-ts";

import { IWatchlistItem } from "@/types";

const STORAGE_KEY = "tmovies:watchlist";

interface WatchlistContextValue {
  items: IWatchlistItem[];
  add: (item: IWatchlistItem) => void;
  remove: (id: string, category: "movie" | "tv") => void;
  toggle: (item: IWatchlistItem) => void;
  has: (id: string, category: "movie" | "tv") => boolean;
}

const context = React.createContext<WatchlistContextValue>({
  items: [],
  add: () => {},
  remove: () => {},
  toggle: () => {},
  has: () => false,
});

interface Props {
  children: React.ReactNode;
}

const matches = (item: IWatchlistItem, id: string, category: "movie" | "tv") =>
  String(item.id) === String(id) && item.category === category;

const WatchlistProvider = ({ children }: Props) => {
  const [items, setItems] = useLocalStorage<IWatchlistItem[]>(STORAGE_KEY, []);

  const has = useCallback(
    (id: string, category: "movie" | "tv") =>
      items.some((item) => matches(item, id, category)),
    [items]
  );

  const add = useCallback(
    (item: IWatchlistItem) => {
      setItems((prev) =>
        prev.some((i) => matches(i, item.id, item.category))
          ? prev
          : [{ ...item, addedAt: Date.now() }, ...prev]
      );
    },
    [setItems]
  );

  const remove = useCallback(
    (id: string, category: "movie" | "tv") => {
      setItems((prev) => prev.filter((item) => !matches(item, id, category)));
    },
    [setItems]
  );

  const toggle = useCallback(
    (item: IWatchlistItem) => {
      setItems((prev) =>
        prev.some((i) => matches(i, item.id, item.category))
          ? prev.filter((i) => !matches(i, item.id, item.category))
          : [{ ...item, addedAt: Date.now() }, ...prev]
      );
    },
    [setItems]
  );

  return (
    <context.Provider value={{ items, add, remove, toggle, has }}>
      {children}
    </context.Provider>
  );
};

export default WatchlistProvider;

export const useWatchlist = () => useContext(context);
