import { createContext, useContext, useState, ReactNode, useEffect } from "react";

export type Item = {
  id: string;
  label: string;
};

type ListContextType = {
  verticalItems: Item[];
  horizontalItems: Item[];
  moveToHorizontal: (id: string) => void;
  addHorizontalItemMotion:boolean;
  setAddHorizontalItemMotion: (v:boolean) => void;
  expandListMotion: boolean;
  setExpandListMotion: (v:boolean) => void;
};

const ListContext = createContext<ListContextType | null>(null);

export function ListProvider({ children }: { children: ReactNode }) {
  const [verticalItems, setVerticalItems] = useState<Item[]>([
    { id: crypto.randomUUID(), label: "Item 1" },
    { id: crypto.randomUUID(), label: "Item 2" },
    { id: crypto.randomUUID(), label: "Item 3" },
    { id: crypto.randomUUID(), label: "Item 4" },
    { id: crypto.randomUUID(), label: "Item 5" },
    { id: crypto.randomUUID(), label: "Item 6" },
    { id: crypto.randomUUID(), label: "Item 7" },
    { id: crypto.randomUUID(), label: "Item 8" },
    { id: crypto.randomUUID(), label: "Item 9" },
    { id: crypto.randomUUID(), label: "Item 10" },
    { id: crypto.randomUUID(), label: "Item 11" },
    { id: crypto.randomUUID(), label: "Item 12" },
  ]);

  const [horizontalItems, setHorizontalItems] = useState<Item[]>([]);
  const [addHorizontalItemMotion, setAddHorizontalItemMotion] = useState(false);
  const [expandListMotion, setExpandListMotion] = useState(false);

  const moveToHorizontal = (id: string) => {
    
    const target = verticalItems.find((item) => item.id === id);
    if(!target) return;

    setVerticalItems((prev) => {
        return prev.filter((item) => item.id !== id);
    });
    if(horizontalItems.length === 0) setExpandListMotion(true);
    setHorizontalItems((prev) => [...prev, target]);
    setAddHorizontalItemMotion(true);
  };


  return (
    <ListContext.Provider
      value={{ verticalItems, horizontalItems, moveToHorizontal, addHorizontalItemMotion, setAddHorizontalItemMotion, expandListMotion, setExpandListMotion }}
    >
      {children}
    </ListContext.Provider>
  );
}

export const useListContext = () => {
  const ctx = useContext(ListContext);
  if (!ctx) throw new Error("ListProvider로 감싸야 합니다");
  return ctx;
};