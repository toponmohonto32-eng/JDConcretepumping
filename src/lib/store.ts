import { create } from "zustand";

export type PageSlug =
  | "home"
  | "services"
  | "service-detail"
  | "about"
  | "process"
  | "projects"
  | "project-detail"
  | "areas"
  | "contact";

interface NavState {
  currentPage: PageSlug;
  pageParam: string; // service slug or project slug for detail pages
  navigate: (page: PageSlug, param?: string) => void;
  goHome: () => void;
}

export const useNavStore = create<NavState>((set) => ({
  currentPage: "home",
  pageParam: "",
  navigate: (page, param = "") => {
    set({ currentPage: page, pageParam: param });
    window.scrollTo({ top: 0, behavior: "smooth" });
  },
  goHome: () => {
    set({ currentPage: "home", pageParam: "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  },
}));
