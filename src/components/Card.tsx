import { memo } from 'react';
import useStore, { type StoreState } from '../store/useStore';
import type { PokemonCard } from '../services/pokeapi';

type Props = {
  card: PokemonCard;
  onDetails?: (card: PokemonCard) => void;
};

function CardComponent({ card, onDetails }: Props) {
  const select = useStore((s: StoreState) => s.select);
  const isInvoked = useStore((s: StoreState) => s.invokedIds.has(card.id));
  const selected = useStore((s: StoreState) => s.selected);
  const toggleInvoke = useStore((s: StoreState) => s.toggleInvoke);
  const isSelected = selected?.id === card.id;

  return (
    <div className={`card ${isSelected ? 'selected' : ''}`}>
      <button className="card-hit" onClick={() => select(card)} aria-label={`Seleccionar ${card.name}`}></button>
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
        <div className="card-state">{isInvoked ? 'Invocado' : 'Disponible'}</div>
      </div>
      {isSelected && (
        <div className="card-actions">
          <button className="action" onClick={() => toggleInvoke(card.id)}>
            {isInvoked ? 'Desinvocar' : 'Invocar'}
          </button>
          <button className="action ghost" onClick={() => onDetails?.(card)}>Ver detalle</button>
        </div>
      )}
    </div>
  );
}

const Card = memo(CardComponent);
export default Card;
