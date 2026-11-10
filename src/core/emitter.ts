export type Unsub = () => void;

/** Tiny typed event emitter. `E` maps event names to payload types. */
export class Emitter<E extends object> {
  private readonly map = new Map<keyof E, Set<(payload: never) => void>>();

  on<K extends keyof E>(type: K, cb: (payload: E[K]) => void): Unsub {
    let set = this.map.get(type);
    if (!set) this.map.set(type, (set = new Set()));
    set.add(cb as (payload: never) => void);
    return () => {
      set.delete(cb as (payload: never) => void);
    };
  }

  once<K extends keyof E>(type: K, cb: (payload: E[K]) => void): Unsub {
    const off = this.on(type, (p) => {
      off();
      cb(p);
    });
    return off;
  }

  emit<K extends keyof E>(type: K, payload: E[K]): void {
    const set = this.map.get(type);
    if (!set) return;
    // Copy: listeners may unsubscribe while we iterate.
    for (const cb of [...set]) (cb as (payload: E[K]) => void)(payload);
  }

  clear(): void {
    this.map.clear();
  }
}
