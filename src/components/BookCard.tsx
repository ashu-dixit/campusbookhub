import { Book } from '../types';

interface Props {
    book: Book;
    onRequest: (book: Book) => void;
}

export default function BookCard({ book, onRequest }: Props) {
    return (
        <div className="book-card">
            <strong>{book.title}</strong>
            <small style={{ color:'var(--text-dim)', fontSize:'.7rem', letterSpacing:'.5px' }}>{book.author}</small>
            <span className="badge">{book.subject}</span>
            {book.edition && <span style={{ fontSize:'.65rem', color:'var(--text-dim)' }}>Ed. {book.edition}</span>}
            <span className={`status ${!book.available ? 'unavailable' : ''}`}>
        {book.available ? 'Available' : 'Unavailable'}
      </span>
            <div style={{ display:'flex', gap:'.45rem', marginTop:'.4rem' }}>
                <button
                    style={{ width:'100%' }}
                    disabled={!book.available}
                    onClick={() => onRequest(book)}
                >
                    Request
                </button>
            </div>
        </div>
    );
}