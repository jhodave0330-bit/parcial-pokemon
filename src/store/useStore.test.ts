import useStore from './useStore';
import { describe, it, expect } from 'vitest';

describe('useStore', () => {
  it('sets selected card', () => {
    const card = { id: 1, name: 'bulbasaur', image: 'img' };
    useStore.getState().select(card);
    expect(useStore.getState().selected).toEqual(card);
  });

  it('toggles invoke state', async () => {
    const id = 25;
    const before = useStore.getState().invokedIds.has(id);
    await useStore.getState().toggleInvoke(id);
    const after = useStore.getState().invokedIds.has(id);
    expect(after).toBe(!before);
  });
});
