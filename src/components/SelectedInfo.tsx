import { useEffect, useState } from 'react';
import useStore, { type StoreState } from '@/store/useStore';
import { fetchPokemonDetails, type PokemonDetails } from '@/services/pokeapi';

export default function SelectedInfo() {
  const selected = useStore((s: StoreState) => s.selected);
  const invokedIds = useStore((s: StoreState) => s.invokedIds);
  const toggleInvoke = useStore((s: StoreState) => s.toggleInvoke);
  const [isOpen, setIsOpen] = useState(true);
  const [details, setDetails] = useState<PokemonDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    async function run() {
      if (!selected) {
        setDetails(null);
        setError(null);
        setLoading(false);
        return;
      }
      setLoading(true);
      setError(null);
      try {
        const d = await fetchPokemonDetails(selected.id);
        if (alive) setDetails(d);
      } catch (e: any) {
        if (alive) setError(e?.message ?? 'Error al cargar detalles');
      } finally {
        if (alive) setLoading(false);
      }
    }
    run();
    return () => {
      alive = false;
    };
  }, [selected?.id]);

  // Collapse by default on small screens
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 640px)');
    setIsOpen(!mq.matches);
  }, []);

  const isInvoked = selected ? invokedIds.has(selected.id) : false;

  return (
    <div className={`info collapsible ${isOpen ? 'open' : ''}`} style={{ gridColumn: '1 / -1', padding: '10px 12px' }}>
      {!selected ? (
        <>
          <div className="info-header">
            <strong style={{ color: 'var(--text)' }}>Información</strong>
            <button className="info-toggle" onClick={() => setIsOpen((v) => !v)}>
              {isOpen ? 'Ocultar' : 'Mostrar'}
            </button>
          </div>
          <div className="info-body" style={{ color: 'var(--muted)' }}>Selecciona un Pokémon para ver su información.</div>
        </>
      ) : (
        <>
          <div className="info-header">
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <strong style={{ textTransform: 'capitalize' }}>{selected.name}</strong>
              <span style={{ color: 'var(--muted)' }}>#{selected.id}</span>
            </div>
            <button className="info-toggle" onClick={() => setIsOpen((v) => !v)}>
              {isOpen ? 'Ocultar' : 'Mostrar'}
            </button>
          </div>
          <div className="info-body" style={{ display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: 12, alignItems: 'center' }}>
            <div style={{ width: 80, height: 80, display: 'grid', placeItems: 'center' }}>
              <img
                src={details?.artwork ?? selected.image}
                alt={selected.name}
                loading="lazy"
                decoding="async"
                style={{ maxWidth: '100%', maxHeight: '100%', imageRendering: 'auto' }}
              />
            </div>
            <div style={{ display: 'grid', gap: 6 }}>
              {loading ? (
                <div style={{ color: 'var(--muted)' }}>Cargando detalles…</div>
              ) : error ? (
                <div style={{ color: '#fca5a5' }}>Error: {error}</div>
              ) : details ? (
                <div style={{ display: 'grid', gap: 6 }}>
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
              ) : null}
            </div>
            <div>
              <button
                className="invocar"
                onClick={() => selected && toggleInvoke(selected.id)}
                title={isInvoked ? 'Desinvocar' : 'Invocar'}
              >
                {isInvoked ? 'Desinvocar ⟲' : 'Invocar ⚡'}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
