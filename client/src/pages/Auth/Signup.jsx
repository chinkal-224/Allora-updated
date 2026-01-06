import { useState, useContext } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await register(username, email, password);
            navigate('/explore');
        } catch (err) {
            alert('Signup failed: ' + (err.response?.data?.message || err.message));
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
            <form onSubmit={handleSubmit} style={{ background: 'var(--card-bg)', padding: '3rem', borderRadius: '20px', width: '400px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <h2 style={{ textAlign: 'center' }}>Join ALLORA</h2>
                <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required style={{ padding: '1rem', borderRadius: '10px', border: 'none' }} />
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ padding: '1rem', borderRadius: '10px', border: 'none' }} />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ padding: '1rem', borderRadius: '10px', border: 'none' }} />
                <button type="submit" style={{ padding: '1rem', background: 'var(--accent-color)', color: 'white', borderRadius: '10px', fontWeight: 'bold' }}>Sign Up</button>
            </form>
        </div>
    );
};

export default Signup;
