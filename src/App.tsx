import { Suspense, lazy, useEffect } from 'react';
import CardGrid from '@/components/CardGrid';
const Viewer3D = lazy(() => import('@/components/Viewer3D'));
import useStore, { type StoreState } from '@/store/useStore';

export default function App() {
  const load = useStore((s: StoreState) => s.loadInitial);
  const selected = useStore((s: StoreState) => s.selected);
  const invoked = useStore((s: StoreState) => s.invokedIds);
  const toggleInvoke = useStore((s: StoreState) => s.toggleInvoke);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="app">
      <header className="header">
        <div className="title">
          <span className="title-badge">Pokémon</span>
          <h1>3D Cards</h1>
        </div>
        <div className="toolbar">
          {selected && (
            <button className="invocar" onClick={() => toggleInvoke(selected.id)}>
              Invocar {invoked.has(selected.id) ? '⟲' : '⚡'}
            </button>
          )}
        </div>
      </header>
      <CardGrid />
      <div className="viewer">
        <Suspense fallback={<div style={{display:'grid',placeItems:'center',height:'100%',color:'#9ca3af'}}>Cargando vista 3D…</div>}>
          <Viewer3D />
        </Suspense>
      </div>
    </div>
  );
}
