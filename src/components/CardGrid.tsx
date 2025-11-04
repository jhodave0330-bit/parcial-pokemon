import useStore, { type StoreState } from '../store/useStore';
import Card from './Card';

export default function CardGrid() {
  const { cards, loading, error } = useStore((s: StoreState) => ({
    cards: s.cards,
    loading: s.loading,
    error: s.error
  }));

  if (loading) return <div className="grid">Cargando Pokémon…</div>;
  if (error) return <div className="grid">Error: {error}</div>;

  return (
    <div className="grid">
      {cards.map((c) => (
        <Card key={c.id} card={c} />
      ))}
    </div>
  );
}
