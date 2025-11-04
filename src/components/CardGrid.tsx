import { useMemo, useState } from 'react';
import useStore, { type StoreState } from '../store/useStore';
import Card from './Card';
import SelectedInfo from './SelectedInfo';

const PAGE = 24; // render fewer items initially for performance

export default function CardGrid() {
  const { cards, loading, error } = useStore((s: StoreState) => ({
    cards: s.cards,
    loading: s.loading,
    error: s.error
  }));
  const [visible, setVisible] = useState(PAGE);
  const show = useMemo(() => cards.slice(0, visible), [cards, visible]);

  if (loading) return <div className="grid">Cargando Pokémon…</div>;
  if (error) return <div className="grid">Error: {error}</div>;

  return (
    <>
      <div className="grid">
        <SelectedInfo />
        {show.map((c) => (
          <Card key={c.id} card={c} />
        ))}
      </div>
      {visible < cards.length && (
        <div style={{ display: 'grid', placeItems: 'center', padding: 12 }}>
          <button
            className="invocar"
            onClick={() => setVisible((v) => Math.min(v + PAGE, cards.length))}
          >
            Cargar más
          </button>
        </div>
      )}
    </>
  );
}
