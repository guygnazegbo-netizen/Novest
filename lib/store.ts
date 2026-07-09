import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  Company,
  DividendeRecu,
  FaitGenerateur,
  JournalNeoEntry,
  NewsItem,
  PricePoint,
  SignalParams,
  Transaction,
} from "@/types";
import { CATALOGUE_BRVM } from "@/lib/data/catalogue";
import { todayISO } from "@/lib/format";

function genId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

interface NovestState {
  overrides: Record<string, Partial<Company>>;
  priceHistory: Record<string, PricePoint[]>;
  followed: string[];
  params: SignalParams;
  maSGI: string;
  theme: "light" | "dark";
  transactions: Transaction[];
  dividendesRecus: DividendeRecu[];
  notes: Record<string, string>;
  faits: FaitGenerateur[];
  journalNeo: JournalNeoEntry[];
  news: NewsItem[];
  lastRefreshAt: string | null;

  toggleFollow: (ticker: string) => void;
  followAll: () => void;
  isFollowed: (ticker: string) => boolean;

  updateCompany: (ticker: string, patch: Partial<Company>) => void;
  setPriceHistory: (ticker: string, points: PricePoint[]) => void;
  getCompany: (ticker: string) => Company | undefined;
  getCatalogue: () => Company[];

  addTransaction: (t: Omit<Transaction, "id">) => void;
  removeTransaction: (id: string) => void;

  addDividende: (d: Omit<DividendeRecu, "id">) => void;
  removeDividende: (id: string) => void;

  setNote: (ticker: string, texte: string) => void;

  addFait: (f: Omit<FaitGenerateur, "id">) => void;
  removeFait: (id: string) => void;

  addJournalNeo: (texte: string) => void;
  removeJournalNeo: (id: string) => void;

  addNewsItems: (items: Omit<NewsItem, "id">[]) => void;

  setParams: (patch: Partial<SignalParams>) => void;
  setMaSGI: (sgi: string) => void;
  setTheme: (theme: "light" | "dark") => void;
  setLastRefreshAt: (iso: string) => void;

  resetAll: () => void;
}

const DEFAULT_PARAMS: SignalParams = {
  seuilRendement: 6,
  seuilTendance: -5,
  fraisCourtageDefaut: 1.2,
};

const initialState = {
  overrides: {},
  priceHistory: {},
  followed: [],
  params: DEFAULT_PARAMS,
  maSGI: "AGI Finance",
  theme: "light" as const,
  transactions: [],
  dividendesRecus: [],
  notes: {},
  faits: [],
  journalNeo: [],
  news: [],
  lastRefreshAt: null,
};

export const useNovestStore = create<NovestState>()(
  persist(
    (set, get) => ({
      ...initialState,

      toggleFollow: (ticker) =>
        set((state) => ({
          followed: state.followed.includes(ticker)
            ? state.followed.filter((t) => t !== ticker)
            : [...state.followed, ticker],
        })),

      followAll: () =>
        set(() => ({ followed: CATALOGUE_BRVM.map((c) => c.ticker) })),

      isFollowed: (ticker) => get().followed.includes(ticker),

      updateCompany: (ticker, patch) =>
        set((state) => {
          const nextOverrides = {
            ...state.overrides,
            [ticker]: { ...state.overrides[ticker], ...patch },
          };
          let nextHistory = state.priceHistory;
          if (typeof patch.cours === "number") {
            const existing = state.priceHistory[ticker] ?? [];
            nextHistory = {
              ...state.priceHistory,
              [ticker]: [...existing, { date: todayISO(), cours: patch.cours }],
            };
          }
          return { overrides: nextOverrides, priceHistory: nextHistory };
        }),

      setPriceHistory: (ticker, points) =>
        set((state) => ({
          priceHistory: {
            ...state.priceHistory,
            [ticker]: [...points].sort((a, b) => a.date.localeCompare(b.date)),
          },
        })),

      getCompany: (ticker) => {
        const base = CATALOGUE_BRVM.find((c) => c.ticker === ticker);
        if (!base) return undefined;
        return { ...base, ...get().overrides[ticker] };
      },

      getCatalogue: () => {
        const { overrides } = get();
        return CATALOGUE_BRVM.map((c) => ({ ...c, ...overrides[c.ticker] }));
      },

      addTransaction: (t) =>
        set((state) => ({
          transactions: [...state.transactions, { ...t, id: genId() }],
        })),
      removeTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        })),

      addDividende: (d) =>
        set((state) => ({
          dividendesRecus: [...state.dividendesRecus, { ...d, id: genId() }],
        })),
      removeDividende: (id) =>
        set((state) => ({
          dividendesRecus: state.dividendesRecus.filter((d) => d.id !== id),
        })),

      setNote: (ticker, texte) =>
        set((state) => ({ notes: { ...state.notes, [ticker]: texte } })),

      addFait: (f) =>
        set((state) => ({ faits: [{ ...f, id: genId() }, ...state.faits] })),
      removeFait: (id) =>
        set((state) => ({ faits: state.faits.filter((f) => f.id !== id) })),

      addJournalNeo: (texte) =>
        set((state) => ({
          journalNeo: [
            { id: genId(), date: todayISO(), texte },
            ...state.journalNeo,
          ],
        })),
      removeJournalNeo: (id) =>
        set((state) => ({
          journalNeo: state.journalNeo.filter((j) => j.id !== id),
        })),

      addNewsItems: (items) =>
        set((state) => ({
          news: [
            ...items.map((i) => ({ ...i, id: genId() })),
            ...state.news,
          ],
        })),

      setParams: (patch) =>
        set((state) => ({ params: { ...state.params, ...patch } })),
      setMaSGI: (sgi) => set({ maSGI: sgi }),
      setTheme: (theme) => set({ theme }),
      setLastRefreshAt: (iso) => set({ lastRefreshAt: iso }),

      resetAll: () => set({ ...initialState }),
    }),
    {
      name: "novest-store-v1",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
