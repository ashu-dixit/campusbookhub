import { User } from 'firebase/auth';
import { Link } from 'react-router-dom';
import BookList from './BookList';

interface Props {
    user: User;
}

export default function MyBooksPage({ user }: Props) {
    return (
        <div className="app-shell">
            <header className="header">
                <h2>CampusBookHub</h2>
                <div style={{ display:'flex', gap:'.5rem' }}>
                    <Link to="/" className="secondary">Back</Link>
                </div>
            </header>
            <div className="panel">
                <h2>My Books</h2>
                <BookList ownerId={user.uid} hideRequestButton />
            </div>
        </div>
    );
}
