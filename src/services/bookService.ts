import { db } from '../firebase';
import {
    collection,
    addDoc,
    doc,
    updateDoc,
    getDocs,
    query,
    where,
    orderBy
} from 'firebase/firestore';
import { Book } from '../types';

const booksCol = collection(db, 'books');

export async function addBook(data: Omit<Book, 'id' | 'createdAt' | 'available'>) {
    const docRef = await addDoc(booksCol, {
        ...data,
        available: true,
        createdAt: Date.now()
    });
    return docRef.id;
}

export async function listBooks(filters?: { subject?: string; ownerId?: string }) {
    let q: any = booksCol;
    const constraints: any[] = [];
    if (filters?.subject) constraints.push(where('subject', '==', filters.subject));
    if (filters?.ownerId) constraints.push(where('ownerId', '==', filters.ownerId));
    if (constraints.length) {
        q = query(booksCol, ...constraints, orderBy('createdAt', 'desc'));
    }
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...(d.data() as any) })) as Book[];
}

export async function markAvailability(bookId: string, available: boolean) {
    await updateDoc(doc(db, 'books', bookId), { available });
}