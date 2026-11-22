import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Ensure standard Web Storage API is available in jsdom under Node 25+
if (typeof globalThis.localStorage?.getItem !== 'function') {
    const store = new Map();
    const memoryStorage = {
        getItem: (key) => (store.has(String(key)) ? store.get(String(key)) : null),
        setItem: (key, value) => {
            store.set(String(key), String(value));
        },
        removeItem: (key) => {
            store.delete(String(key));
        },
        clear: () => {
            store.clear();
        },
        key: (index) => Array.from(store.keys())[index] ?? null,
        get length() {
            return store.size;
        }
    };
    Object.defineProperty(globalThis, 'localStorage', {
        value: memoryStorage,
        configurable: true,
        writable: true
    });
    if (typeof window !== 'undefined') {
        Object.defineProperty(window, 'localStorage', {
            value: memoryStorage,
            configurable: true,
            writable: true
        });
    }
}

// Runs a cleanup after each test case (e.g. clearing jsdom)
afterEach(() => {
    cleanup();
    globalThis.localStorage?.clear?.();
});
