export interface UserProfile {
    uid: string;
    name: string;
    email: string;
    photoURL?: string;
    points: number;
    createdAt: number;
}

export interface Book {
    id: string;
    ownerId: string;
    title: string;
    author: string;
    subject: string;
    course?: string;
    edition?: string;
    condition?: string;
    coverUrl?: string;
    available: boolean;
    createdAt: number;
}

export type RequestStatus = 'pending' | 'accepted' | 'declined' | 'given' | 'returned';

export interface BookRequest {
    id: string;
    bookId: string;
    requesterId: string;
    ownerId: string;
    status: RequestStatus;
    createdAt: number;
    updatedAt: number;
}