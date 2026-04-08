export type Theme = {
  id: string;
  name: string;
  imageUrl: string;
  primaryColor: string;
  lightBackground: string;
};

export const THEMES: Theme[] = [
  {
    id: "mountain",
    name: "Alpine Peaks",
    imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop", // Mountains
    primaryColor: "#0ea5e9", // Sky Blue
    lightBackground: "#e0f2fe",
  },
  {
    id: "desert",
    name: "Desert Dunes",
    imageUrl: "https://images.unsplash.com/photo-1682687981922-7b55dbb30892?q=80&w=2071&auto=format&fit=crop", // Desert dunes
    primaryColor: "#f97316", // Orange
    lightBackground: "#ffedd5",
  },
  {
    id: "forest",
    name: "Deep Forest",
    imageUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=2070&auto=format&fit=crop", // Forest
    primaryColor: "#22c55e", // Green
    lightBackground: "#dcfce7",
  },
];
