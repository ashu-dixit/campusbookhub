import { useState } from 'react';
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '../firebase'; // adjust path if different

export default function AuthScreen() {
    const [email, setEmail] = useState('');
    const [pw, setPw] = useState('');
    const [err, setErr] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    async function login(e: React.FormEvent) {
        e.preventDefault();
        setErr(null);
        setLoading(true);
        try {
            await signInWithEmailAndPassword(auth, email.trim(), pw);
        } catch (e: any) {
            setErr(e.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    }

    async function google() {
        setErr(null);
        try {
            await signInWithPopup(auth, new GoogleAuthProvider());
        } catch (e: any) {
            setErr(e.message || 'Google sign-in failed');
        }
    }

    return (
        <div style={{
            minHeight:'100dvh',
            display:'flex',
            alignItems:'center',
            justifyContent:'center',
            background:'#0f172a',
            color:'#e2e8f0',
            padding:24
        }}>
            <form onSubmit={login} style={{
                width:340,
                background:'#1e293b',
                padding:'1.75rem 1.5rem',
                border:'1px solid #334155',
                borderRadius:12,
                display:'flex',
                flexDirection:'column',
                gap:12
            }}>
                <h2 style={{ margin:0, fontSize:'1.15rem' }}>CampusBookHub Login</h2>
                {err && <div style={{ color:'#f87171', fontSize:'.8rem' }}>{err}</div>}
                <input
                    required
                    placeholder="Email"
                    type="email"
                    value={email}
                    onChange={e=>setEmail(e.target.value)}
                />
                <input
                    required
                    placeholder="Password"
                    type="password"
                    value={pw}
                    onChange={e=>setPw(e.target.value)}
                />
                <button disabled={loading} type="submit">
                    {loading ? 'Signing in...' : 'Sign In'}
                </button>
                <div style={{ textAlign:'center', fontSize:'.7rem', opacity:.7 }}>or</div>
                <button type="button" className="secondary" onClick={google}>
                    Continue with Google
                </button>
            </form>
        </div>
    );
}