/**
 * Sincronización del progreso entre este navegador y la nube (Firestore).
 *
 * El curso guarda todo en localStorage con claves que empiezan con "curso-py":
 *   - "curso-py-c1"          → actividades completadas, última clase, checklist (objeto JSON)
 *   - "curso-py-c1-<editor>" → el código que escribió en cada editor
 *   - "curso-py-vfs"         → los archivos que crearon sus programas (objeto JSON)
 * Cuando hay sesión iniciada, cada cambio se sube (con una pequeña espera) a users/{uid}.
 */
import { doc, getDoc, setDoc } from "firebase/firestore";
import { getFirebase } from "./firebase";

const PREFIX = "curso-py";
const STORE_KEY = "curso-py-c1";
const VFS_KEY = "curso-py-vfs";
const CODE_PREFIX = "curso-py-c1-";
const META_KEY = "curso-py-meta"; // { changedAt: number } — cuándo cambió algo en este navegador
const MAX_BYTES = 900_000; // Firestore admite hasta ~1 MB por documento

export type Snapshot = {
  store: Record<string, unknown>;
  code: Record<string, string>;
  vfs: Record<string, string>;
  updatedAt: number;
};

let suppress = false;
let currentUid: string | null = null;
let timer: ReturnType<typeof setTimeout> | null = null;
let hooked = false;

function parse<T>(raw: string | null, fallback: T): T {
  try {
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function readLocal(): Snapshot {
  const code: Record<string, string> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith(CODE_PREFIX)) code[k.slice(CODE_PREFIX.length)] = localStorage.getItem(k) ?? "";
  }
  return {
    store: parse(localStorage.getItem(STORE_KEY), {}),
    code,
    vfs: parse(localStorage.getItem(VFS_KEY), {}),
    updatedAt: parse<{ changedAt?: number }>(localStorage.getItem(META_KEY), {}).changedAt ?? 0,
  };
}

function writeLocal(s: Snapshot) {
  suppress = true;
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(s.store));
    localStorage.setItem(VFS_KEY, JSON.stringify(s.vfs));
    for (const [k, v] of Object.entries(s.code)) localStorage.setItem(CODE_PREFIX + k, v);
    localStorage.setItem(META_KEY, JSON.stringify({ changedAt: s.updatedAt }));
  } finally {
    suppress = false;
  }
}

/** Une lo local con lo de la nube. El progreso se suma; el resto lo decide el más reciente. */
export function merge(local: Snapshot, remote: Snapshot): Snapshot {
  const newer = remote.updatedAt > local.updatedAt ? remote : local;
  const older = newer === remote ? local : remote;
  const store: Record<string, unknown> = { ...older.store, ...newer.store };
  // Una actividad completada en cualquier dispositivo cuenta como completada.
  for (const src of [local.store, remote.store])
    for (const [k, v] of Object.entries(src)) if (v === 1 || v === true) store[k] = v;
  return {
    store,
    code: { ...older.code, ...newer.code },
    vfs: { ...older.vfs, ...newer.vfs },
    updatedAt: Math.max(local.updatedAt, remote.updatedAt),
  };
}

const same = (a: Snapshot, b: Snapshot) =>
  JSON.stringify([a.store, a.code, a.vfs]) === JSON.stringify([b.store, b.code, b.vfs]);

async function push(uid: string, s: Snapshot) {
  const fb = getFirebase();
  if (!fb) return;
  let data: Snapshot = s;
  if (JSON.stringify(s).length > MAX_BYTES) data = { ...s, vfs: {} }; // los archivos son lo único que puede crecer mucho
  await setDoc(doc(fb.db, "users", uid), { ...data, v: 1 });
}

/** Al iniciar sesión: trae lo de la nube, lo une con lo local y guarda el resultado en los dos lados. */
export async function pullAndMerge(uid: string): Promise<boolean> {
  const fb = getFirebase();
  if (!fb) return false;
  currentUid = uid;
  const snap = await getDoc(doc(fb.db, "users", uid));
  const local = readLocal();
  const remote = snap.exists()
    ? ({ store: {}, code: {}, vfs: {}, updatedAt: 0, ...snap.data() } as Snapshot)
    : { store: {}, code: {}, vfs: {}, updatedAt: 0 };
  const merged = merge(local, remote);
  const changedLocal = !same(local, merged);
  if (changedLocal) writeLocal(merged);
  if (!snap.exists() || !same(remote, merged)) await push(uid, { ...merged, updatedAt: Date.now() });
  return changedLocal;
}

export function stopSync() {
  currentUid = null;
  if (timer) clearTimeout(timer);
}

function schedulePush() {
  if (!currentUid) return;
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    if (currentUid) push(currentUid, readLocal()).catch((e) => console.error("No se pudo guardar en la nube", e));
  }, 1500);
}

/** Escucha cada vez que el curso guarda algo en localStorage, para subirlo. */
export function installLocalHook() {
  if (hooked || typeof window === "undefined") return;
  hooked = true;
  const proto = Storage.prototype;
  const set = proto.setItem;
  const remove = proto.removeItem;
  const touched = (key: string) => {
    if (suppress || !key.startsWith(PREFIX) || key === META_KEY) return;
    set.call(localStorage, META_KEY, JSON.stringify({ changedAt: Date.now() }));
    schedulePush();
  };
  proto.setItem = function (key: string, value: string) {
    set.call(this, key, value);
    if (this === localStorage) touched(key);
  };
  proto.removeItem = function (key: string) {
    remove.call(this, key);
    if (this === localStorage) touched(key);
  };
  // Si la persona cierra la pestaña con cambios pendientes, intentamos guardarlos.
  window.addEventListener("pagehide", () => {
    if (timer && currentUid) {
      clearTimeout(timer);
      push(currentUid, readLocal()).catch(() => {});
    }
  });
}

/** Al cerrar sesión se borra el progreso de este navegador (queda guardado en la nube). */
export function clearLocal() {
  suppress = true;
  try {
    const keys: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(PREFIX)) keys.push(k);
    }
    keys.forEach((k) => localStorage.removeItem(k));
  } finally {
    suppress = false;
  }
}
