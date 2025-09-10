import { Book } from '../types';

export async function fetchMyBooks(): Promise<Book[]> {
    const resp = await fetch('/api/me/books', {
        method: 'GET',
        credentials: 'include',
        headers: { 'Accept': 'application/json' }
    });
    if (!resp.ok) throw new Error(`My books fetch failed: ${resp.status}`);
    return await resp.json() as Book[];
}