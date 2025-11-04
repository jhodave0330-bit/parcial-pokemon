import { useEffect, useState } from 'react';
import { fetchPokemonDetails, type PokemonDetails } from '@/services/pokeapi';
import useStore, { type StoreState } from '@/store/useStore';

type Props = {
  id: number;
  onClose: () => void;
};

export default function DetailsModal({ id, onClose }: Props) {
  const [details, setDetails] = useState<PokemonDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const toggleInvoke = useStore((s: StoreState) => s.toggleInvoke);
  const invoked = useStore((s: StoreState) => s.invokedIds.has(id));

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError(null);
    fetchPokemonDetails(id)
      .then((d) => alive && setDetails(d))
      .catch((e) => alive && setError(e?.message ?? 'Error al cargar detalles'))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [id]);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <strong>Detalles</strong>
          <button className="modal-close" onClick={onClose} aria-label="Cerrar">✕</button>
        </div>
        <div className="modal-body">
          {loading ? (
            <div style={{ color: 'var(--muted)' }}>Cargando…</div>
          ) : error ? (
            <div style={{ color: '#fca5a5' }}>Error: {error}</div>
          ) : details ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 12 }}>
              <div style={{ width: 110, height: 110, display: 'grid', placeItems: 'center' }}>
                <img
                  src={details.artwork ?? ''}
                  alt={details.name}
                  loading="lazy"
                  decoding="async"
                  style={{ maxWidth: '100%', maxHeight: '100%' }}
                />
              </div>
              <div style={{ display: 'grid', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                  <h3 style={{ margin: 0, textTransform: 'capitalize' }}>{details.name}</h3>
                  <span style={{ color: 'var(--muted)' }}>#{details.id}</span>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {details.types.map((t) => (
                    <span className="pill" key={t}>{t}</span>
                  ))}
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                  Altura: <strong style={{ color: 'var(--text)' }}>{details.height.toFixed(1)} m</strong> ·
                  Peso: <strong style={{ color: 'var(--text)' }}>{details.weight.toFixed(1)} kg</strong>
                </div>
                {details.abilities?.length ? (
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {details.abilities.map((a) => (
                      <span className="pill" key={a}>{a}</span>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
        <div className="modal-footer">
          <button className="action" onClick={() => toggleInvoke(id)}>
            {invoked ? 'Desinvocar' : 'Invocar'}
          </button>
          <button className="action ghost" onClick={onClose}>Cerrar</button>
        </div>
      </div>
    </div>
  );
}
