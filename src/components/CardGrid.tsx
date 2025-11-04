import { useEffect, useMemo, useState } from 'react';
import useStore, { type StoreState } from '../store/useStore';
import Card from './Card';
import DetailsModal from '@/components/DetailsModal';

const PAGE = 24; // render fewer items initially for performance

export default function CardGrid() {
  const { cards, loading, error } = useStore((s: StoreState) => ({
    cards: s.cards,
    loading: s.loading,
    error: s.error
  }));
  const invokedIds = useStore((s: StoreState) => s.invokedIds);
  const [query, setQuery] = useState('');
  const [visible, setVisible] = useState(PAGE);
  const [detailId, setDetailId] = useState<number | null>(null);
  const [tab, setTab] = useState<'all' | 'invoked'>('all');

  // Filter by name (simple case-insensitive includes)
  const filteredByQuery = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return cards;
    return cards.filter((c) => c.name.toLowerCase().includes(q));
  }, [cards, query]);

  // Apply tab filter (All vs Invoked)
  const filtered = useMemo(() => {
    if (tab === 'all') return filteredByQuery;
    return filteredByQuery.filter((c) => invokedIds.has(c.id));
  }, [filteredByQuery, invokedIds, tab]);

  const show = useMemo(() => filtered.slice(0, visible), [filtered, visible]);

  // Reset pagination when query changes
  useEffect(() => {
    setVisible(PAGE);
  }, [query, tab]);

  if (loading) return <div className="grid">Cargando Pokémon…</div>;
  if (error) return <div className="grid">Error: {error}</div>;

  return (
    <>
      <div className="grid">
        <div className="grid-toolbar" style={{ gridColumn: '1 / -1' }}>
          <input
            className="search"
            type="search"
            placeholder="Buscar por nombre o ID (ej: pikachu)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Buscar"
          />
          <button className="invocar" onClick={() => undefined}>Buscar</button>
        </div>
        <div className="tabs" style={{ gridColumn: '1 / -1' }}>
          <button
            className={`tab ${tab === 'all' ? 'active' : ''}`}
            onClick={() => setTab('all')}
          >
            Todos ({filteredByQuery.length})
          </button>
          <button
            className={`tab ${tab === 'invoked' ? 'active' : ''}`}
            onClick={() => setTab('invoked')}
          >
            Invocados ({[...invokedIds].filter((id) => filteredByQuery.some((c) => c.id === id)).length})
          </button>
          <div className="results-hint" style={{ marginLeft: 'auto' }}>
            Mostrando: {show.length}
          </div>
        </div>
        {show.map((c) => (
          <Card key={c.id} card={c} onDetails={(card)=> setDetailId(card.id)} />
        ))}
      </div>
      {visible < filtered.length && (
        <div style={{ display: 'grid', placeItems: 'center', padding: 12 }}>
          <button
            className="invocar"
            onClick={() => setVisible((v) => Math.min(v + PAGE, filtered.length))}
          >
            Cargar más
          </button>
        </div>
      )}
      {detailId !== null && (
        <DetailsModal id={detailId} onClose={() => setDetailId(null)} />
      )}
    </>
  );
}
