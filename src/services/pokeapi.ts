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
};

const API = 'https://pokeapi.co/api/v2';

export async function fetchInitialPokemon(limit = 151): Promise<PokemonCard[]> {
  try {
    const res = await fetch(`${API}/pokemon?limit=${limit}`);
    if (!res.ok) throw new Error('Fallo al cargar la lista');
    const data: { results: { name: string; url: string }[] } = await res.json();
    // Map name + id by parsing url id
    const cards: PokemonCard[] = data.results.map((p) => {
      const id = Number(p.url.split('/').filter(Boolean).pop());
      // use official artwork if available, fallback to classic sprite
      const artwork = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
      return { id, name: p.name, image: artwork };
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
  return { id: p.id, name: p.name, types, artwork };
}
