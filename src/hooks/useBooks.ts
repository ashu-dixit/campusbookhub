import { useEffect, useState } from 'react';
import { Book } from '../types';
import { listBooks } from '../services/bookService';

export function useBooks(subject?: string) {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        (async () => {
            setLoading(true);
            const data = await listBooks(subject ? { subject } : undefined);
            setBooks(data);
            setLoading(false);
        })();
    }, [subject]);
    return { books, loading, refresh: async () => setBooks(await listBooks(subject ? { subject } : undefined)) };
}