import { loginWithGoogleDomain, auth } from './firebase';
import AddBookForm from './components/AddBookForm';
import BookList from './components/BookList';
import ProfileSummary from './components/ProfileSummary';
import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MyBooksPage from './components/MyBooksPage';
import AuthScreen from './components/AuthScreen';

function Dashboard({ user }: { user: any }) {
    const [subject, setSubject] = useState('');
    const [selectedBook, setSelectedBook] = useState<any>(null);
    // ownedCount & reqCount refresh logic retained if you had it
    return (
        <div className="app-shell">
            <header className="header">
                <h2>CampusBookHub</h2>
                <div style={{ display:'flex', gap:'.6rem' }}>
                    <button className="secondary" onClick={() => auth.signOut()}>Logout</button>
                </div>
            </header>

            <div className="panel compact">
                <ProfileSummary user={user} /* pass counts if present */ />
            </div>

            <div className="panel">
                <h3>Add a Book</h3>
                <AddBookForm user={user} /* onAdded={...} */ />
            </div>

            {/* Removed inline My Books panel */}

            <div className="panel">
                <h3>Browse Books</h3>
                <div className="inline-filter">
                    <input
                        placeholder="Filter by subject / course"
                        value={subject}
                        onChange={e => setSubject(e.target.value)}
                        style={{ maxWidth: 320 }}
                    />
                </div>
                <div className="separator" />
                <BookList subjectFilter={subject || undefined} onRequest={b => setSelectedBook(b)} />
            </div>

            {/* Keep your modal & footer */}
            {/* <BookRequestModal ... /> */}
        </div>
    );
}

export default function App() {
    const [user, setUser] = useState<any>(null);
    const [init, setInit] = useState(true);

    useEffect(() => {
        const unsub = auth.onAuthStateChanged(u => {
            setUser(u);
            setInit(false);
        });
        return unsub;
    }, []);

    if (init) return <p>Loading...</p>;
    if (!user) return <AuthScreen />;

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Dashboard user={user} />} />
                <Route path="/my-books" element={<MyBooksPage user={user} />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}