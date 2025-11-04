import { memo } from 'react';
import useStore, { type StoreState } from '../store/useStore';
import type { PokemonCard } from '../services/pokeapi';

type Props = {
  card: PokemonCard;
};

function CardComponent({ card }: Props) {
  const select = useStore((s: StoreState) => s.select);
  const isInvoked = useStore((s: StoreState) => s.invokedIds.has(card.id));
  return (
    <button className="card" onClick={() => select(card)} aria-label={`Seleccionar ${card.name}`}>
      <div className="card-img">
        <img
          src={card.image}
          alt={card.name}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
        />
      </div>
      <div className="card-body">
        <div className="card-name">{card.name}</div>
        <div className="card-state">Estado: {isInvoked ? 'Invocado' : 'Disponible'}</div>
      </div>
    </button>
  );
}

const Card = memo(CardComponent);
export default Card;
