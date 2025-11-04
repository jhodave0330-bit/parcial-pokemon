export type PokemonCard = {
  id: number;
  name: string;
  image: string; // sprite or artwork URL
};

export type PokemonDetails = {
  id: number;
  name: string;
  types: string[];
  artwork: string | null;
  height: number; // meters
  weight: number; // kilograms
  abilities: string[];
};

const API = 'https://pokeapi.co/api/v2';

// Use a smaller default limit to avoid loading too many heavy images at once
export async function fetchInitialPokemon(limit = 60): Promise<PokemonCard[]> {
  try {
    const res = await fetch(`${API}/pokemon?limit=${limit}`);
    if (!res.ok) throw new Error('Fallo al cargar la lista');
    const data: { results: { name: string; url: string }[] } = await res.json();
    // Map name + id by parsing url id
    const cards: PokemonCard[] = data.results.map((p) => {
      const id = Number(p.url.split('/').filter(Boolean).pop());
      // Prefer lightweight sprite for grid thumbnails; use artwork later in 3D viewer
      const sprite = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
      return { id, name: p.name, image: sprite };
    });
    return cards;
  } catch (e) {
    // fallback to bundled json
    const fallback = await import('../data/fallback.json');
    return fallback.default as PokemonCard[];
  }
}

export async function fetchPokemonDetails(id: number): Promise<PokemonDetails> {
  const res = await fetch(`${API}/pokemon/${id}`);
  if (!res.ok) throw new Error('Fallo al cargar detalles');
  const p = await res.json();
  const types = p.types.map((t: any) => t.type.name);
  const artwork = p.sprites.other?.['official-artwork']?.front_default ?? null;
  const height = (p.height ?? 0) / 10; // dm -> m
  const weight = (p.weight ?? 0) / 10; // hg -> kg
  const abilities = (p.abilities ?? []).map((a: any) => a.ability.name);
  return { id: p.id, name: p.name, types, artwork, height, weight, abilities };
}
