import { Book } from '../types';
import { createRequest } from '../services/requestService';
import { User } from 'firebase/auth';
import { useState } from 'react';

interface Props {
    book?: Book;
    user: User;
    onClose: () => void;
}

export default function BookRequestModal({ book, user, onClose }: Props) {
    const [loading, setLoading] = useState(false);
    if (!book) return null;

    async function send() {
        setLoading(true);
        await createRequest({
            bookId: book.id,
            requesterId: user.uid,
            ownerId: book.ownerId
        });
        setLoading(false);
        onClose();
    }

    return (
        <div className="modal-overlay">
            <div className="modal">
                <h3>Request Book</h3>
                <div style={{ fontSize:'.8rem', color:'var(--text-dim)' }}>
                    {book.title} by {book.author}
                </div>
                <div style={{ display:'flex', gap:'.6rem', marginTop:'.25rem' }}>
                    <button onClick={send} disabled={loading}>{loading ? 'Sending…' : 'Confirm Request'}</button>
                    <button type="button" className="secondary" onClick={onClose}>Cancel</button>
                </div>
            </div>
        </div>
    );
}