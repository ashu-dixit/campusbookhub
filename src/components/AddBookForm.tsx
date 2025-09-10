import { FormEvent, useState } from 'react';
import { addBook } from '../services/bookService';
import { User } from 'firebase/auth';

interface Props {
    user: User;
    onAdded: () => void;
}

export default function AddBookForm({ user, onAdded }: Props) {
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [subject, setSubject] = useState('');
    const [edition, setEdition] = useState('');
    const [condition, setCondition] = useState('');
    const [loading, setLoading] = useState(false);

    async function submit(e: FormEvent) {
        e.preventDefault();
        if (!title || !author || !subject) return;
        setLoading(true);
        await addBook({
            ownerId: user.uid,
            title,
            author,
            subject,
            edition,
            condition
        });
        setTitle('');
        setAuthor('');
        setSubject('');
        setEdition('');
        setCondition('');
        setLoading(false);
        onAdded();
    }

    return (
        <form onSubmit={submit} className="form-stack">
            <div className="form-grid">
                <input placeholder="Title *" value={title} onChange={e => setTitle(e.target.value)} required />
                <input placeholder="Author *" value={author} onChange={e => setAuthor(e.target.value)} required />
                <input placeholder="Subject / Course *" value={subject} onChange={e => setSubject(e.target.value)} required />
                <input placeholder="Edition" value={edition} onChange={e => setEdition(e.target.value)} />
                <input placeholder="Condition" value={condition} onChange={e => setCondition(e.target.value)} />
            </div>
            <div style={{ display:'flex', gap:'.6rem' }}>
                <button disabled={loading}>{loading ? 'Saving…' : 'Add Book'}</button>
            </div>
        </form>
    );
}