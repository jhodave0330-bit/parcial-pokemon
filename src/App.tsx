import { useEffect } from 'react';
import CardGrid from './components/CardGrid';
import Viewer3D from './components/Viewer3D';
import useStore, { type StoreState } from './store/useStore';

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
        <Viewer3D />
      </div>
    </div>
  );
}
