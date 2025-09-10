import { db } from '../firebase';
import {
    collection,
    addDoc,
    doc,
    updateDoc,
    getDocs,
    query,
    where
} from 'firebase/firestore';
import { BookRequest, RequestStatus } from '../types';

const requestsCol = collection(db, 'requests');

export async function createRequest(payload: Omit<BookRequest, 'id' | 'createdAt' | 'updatedAt' | 'status'>) {
    const ref = await addDoc(requestsCol, {
        ...payload,
        status: 'pending',
        createdAt: Date.now(),
        updatedAt: Date.now()
    });
    return ref.id;
}

export async function listUserRequests(userId: string) {
    const q = query(requestsCol, where('requesterId', '==', userId));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...(d.data() as any) })) as BookRequest[];
}

export async function listIncoming(ownerId: string) {
    const q = query(requestsCol, where('ownerId', '==', ownerId));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...(d.data() as any) })) as BookRequest[];
}

export async function updateRequest(id: string, status: RequestStatus) {
    await updateDoc(doc(db, 'requests', id), { status, updatedAt: Date.now() });
}