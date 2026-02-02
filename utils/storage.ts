import { Platform } from 'react-native';

// Web-compatible storage fallback
class WebStorage {
    set(key: string, value: string | number | boolean) {
        if (typeof value === 'string') {
            localStorage.setItem(key, value);
        } else {
            localStorage.setItem(key, JSON.stringify(value));
        }
    }

    getString(key: string): string | undefined {
        const value = localStorage.getItem(key);
        return value !== null ? value : undefined;
    }

    getNumber(key: string): number | undefined {
        const value = localStorage.getItem(key);
        return value !== null ? Number(value) : undefined;
    }

    getBoolean(key: string): boolean | undefined {
        const value = localStorage.getItem(key);
        return value !== null ? value === 'true' : undefined;
    }

    delete(key: string) {
        localStorage.removeItem(key);
    }

    clearAll() {
        localStorage.clear();
    }

    contains(key: string): boolean {
        return localStorage.getItem(key) !== null;
    }
}

// Use MMKV for native platforms, localStorage for web
let storage: any;

if (Platform.OS === 'web') {
    storage = new WebStorage();
} else {
    const { MMKV } = require('react-native-mmkv');
    storage = new MMKV({
        id: 'nurquran-storage',
        encryptionKey: 'nurquran-secure-key-2024',
    });
}

export { storage };

/**
 * Storage utility wrapper for MMKV (native) and localStorage (web)
 */
export const StorageService = {
    /**
     * Set a string value
     */
    setString: (key: string, value: string) => {
        storage.set(key, value);
    },

    /**
     * Get a string value
     */
    getString: (key: string): string | undefined => {
        return storage.getString(key);
    },

    /**
     * Set an object (will be stringified)
     */
    setObject: (key: string, value: any) => {
        storage.set(key, JSON.stringify(value));
    },

    /**
     * Get an object (will be parsed)
     */
    getObject: (key: string): any | undefined => {
        const value = storage.getString(key);
        return value ? JSON.parse(value) : undefined;
    },

    /**
     * Set a boolean value
     */
    setBoolean: (key: string, value: boolean) => {
        storage.set(key, value);
    },

    /**
     * Get a boolean value
     */
    getBoolean: (key: string): boolean | undefined => {
        return storage.getBoolean(key);
    },

    /**
     * Set a number value
     */
    setNumber: (key: string, value: number) => {
        storage.set(key, value);
    },

    /**
     * Get a number value
     */
    getNumber: (key: string): number | undefined => {
        return storage.getNumber(key);
    },

    /**
     * Delete a key
     */
    delete: (key: string) => {
        storage.delete(key);
    },

    /**
     * Clear all storage
     */
    clearAll: () => {
        storage.clearAll();
    },

    /**
     * Check if key exists
     */
    contains: (key: string): boolean => {
        return storage.contains(key);
    },
};
