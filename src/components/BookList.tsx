import { useEffect, useState } from 'react';
import { listBooks } from '../services/bookService';
import { Book } from '../types';
import BookCard from "./BookCard";

interface BookListProps {
    subjectFilter?: string;
    ownerId?: string;
    onRequest?(book: Book): void;
    hideRequestButton?: boolean;
}

export default function BookList({
                                     subjectFilter,
                                     ownerId,
                                     onRequest,
                                     hideRequestButton
                                 }: BookListProps) {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(false);
    const [err, setErr] = useState<string | null>(null);

    async function load() {
        setLoading(true);
        setErr(null);
        try {
            const data = await listBooks({
                ownerId,
                subject: subjectFilter?.trim() || undefined
            }) as Book[];
            setBooks(data);
        } catch (e: any) {
            setErr(e.message || 'Load failed');
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        load();
    }, [subjectFilter, ownerId]);

    if (loading) return <p>Loading...</p>;
    if (err) return <p style={{ color: 'crimson' }}>{err}</p>;
    if (!books.length)
        return <p style={{ fontSize: '.85rem', color: 'var(--text-dim)' }}>
            {ownerId ? 'You have not added any books yet.' : 'No books found.'}
        </p>;

    return (
        <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))' }}>
            {books.map(b => (
                <BookCard key={b.id} book={b} onRequest={onRequest} />
            ))}
        </div>
    );
}