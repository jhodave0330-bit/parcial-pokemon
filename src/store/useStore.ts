import { create } from 'zustand';
import { fetchInitialPokemon, fetchPokemonDetails, type PokemonCard } from '../services/pokeapi';

export type StoreState = {
  cards: PokemonCard[];
  loading: boolean;
  error: string | null;
  selected: PokemonCard | null;
  invokedIds: Set<number>;
  loadInitial: () => Promise<void>;
  select: (card: PokemonCard) => void;
  toggleInvoke: (id: number) => Promise<void>;
};

const useStore = create<StoreState>((set, get) => ({
  cards: [],
  loading: false,
  error: null,
  selected: null,
  invokedIds: new Set<number>(),
  loadInitial: async () => {
    try {
      set({ loading: true, error: null });
      const cards = await fetchInitialPokemon();
      set({ cards });
    } catch (e: any) {
      set({ error: e?.message ?? 'Error al cargar Pokémon' });
    } finally {
      set({ loading: false });
    }
  },
  select: (card: PokemonCard) => set({ selected: card }),
  toggleInvoke: async (id: number) => {
    const invoked = new Set(get().invokedIds);
    if (invoked.has(id)) {
      invoked.delete(id);
    } else {
      invoked.add(id);
      // Preload details when invoking (types, artwork)
      try {
        await fetchPokemonDetails(id);
      } catch {
        /* non-blocking */
      }
    }
    set({ invokedIds: invoked });
  }
}));

export default useStore;
