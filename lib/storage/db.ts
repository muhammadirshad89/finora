// Local-only persistence. Everything stays in this browser (IndexedDB). Nothing is sent to any server.
import type { DocData, DocType } from "../docs/types";

export interface SavedDoc { id: string; type: DocType; title: string; updatedAt: number; data: DocData }
const DB = "finoraflow", STORE = "documents", VERSION = 1;

export const storageSupported = () => typeof indexedDB !== "undefined";

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!storageSupported()) return reject(new Error("Local storage is not available in this browser (private mode may block it)."));
    const req = indexedDB.open(DB, VERSION);
    req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE, { keyPath: "id" }); };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(new Error("Could not open local storage."));
  });
}
function run<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T> | void): Promise<T | undefined> {
  return open().then((db) => new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode); const req = fn(tx.objectStore(STORE));
    tx.oncomplete = () => { db.close(); resolve(req ? (req.result as T) : undefined); };
    tx.onerror = () => { db.close(); reject(new Error("Local storage operation failed.")); };
    tx.onabort = () => { db.close(); reject(new Error("Local storage is full or blocked.")); };
  }));
}
export const listDocs = async (): Promise<SavedDoc[]> => ((await run<SavedDoc[]>("readonly", (s) => s.getAll())) ?? []).sort((a, b) => b.updatedAt - a.updatedAt);
export const putDoc = (d: SavedDoc) => run("readwrite", (s) => s.put(d)).then(() => undefined);
export const deleteDoc = (id: string) => run("readwrite", (s) => s.delete(id)).then(() => undefined);
export const clearDocs = () => run("readwrite", (s) => s.clear()).then(() => undefined);

export const docTitle = (d: DocData) => `${d.number || "Untitled"}${d.customer.name ? " · " + d.customer.name : ""}`;
