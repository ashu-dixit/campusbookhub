import { User } from 'firebase/auth';
import { Link } from 'react-router-dom';

interface Props {
    user: User;
    booksOwned: number;
    requestsCount: number;
}

export default function ProfileSummary({ user, booksOwned, requestsCount }: Props) {
    return (
        <div className="profile-box">
            <div style={{
                width:50, height:50, borderRadius:'50%',
                background:'linear-gradient(135deg,#334155,#1e293b)',
                display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:'.7rem', fontWeight:600, letterSpacing:.5,
                border:'1px solid var(--border)', color:'#e2e8f0'
            }}>
                {user.displayName?.split(' ').slice(0,2).map(p => p[0]).join('') || 'U'}
            </div>
            <div>
                <div style={{ fontWeight:600, fontSize:'.9rem' }}>{user.displayName}</div>
                <div className="profile-meta">
                    <span>{user.email}</span>
                </div>
                <div className="count-pills">
                    <div className="count-pill"><Link to="/my-books" className="secondary">Listed: {booksOwned}</Link></div>
                    <div className="count-pill">Requests: {requestsCount}</div>
                </div>
            </div>
        </div>
    );
}