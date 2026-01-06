import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../../contexts/ThemeContext';
import { AuthContext } from '../../contexts/AuthContext';
import { Sun, Moon, LogOut } from 'lucide-react';

const Navbar = () => {
    const { theme, toggleTheme } = useContext(ThemeContext);
    const { token, logout } = useContext(AuthContext);

    return (
        <nav style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1.5rem 3rem',
            backgroundColor: 'var(--nav-bg)',
            backdropFilter: 'blur(10px)',
            position: 'sticky',
            top: 0,
            zIndex: 100,
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        }}>
            <Link to="/" style={{ fontSize: '1.8rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                🦋 ALLORA
            </Link>

            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                <Link to="/" style={{ fontWeight: '600' }}>Home</Link>
                <Link to="/explore" style={{ fontWeight: '600' }}>Explore</Link>
                <Link to="/about" style={{ fontWeight: '600' }}>About Us</Link>
                <Link to="/contact" style={{ fontWeight: '600' }}>Contact</Link>

                {token ? (
                    <button onClick={logout} title="Logout" style={{ background: 'transparent', color: 'inherit' }}>
                        <LogOut size={24} />
                    </button>
                ) : (
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <Link to="/login" style={{ padding: '0.5rem 1rem', border: '2px solid var(--text-color)', borderRadius: '20px', fontWeight: 'bold' }}>Login</Link>
                        <Link to="/signup" style={{ padding: '0.5rem 1rem', background: '#ff6b6b', color: 'white', borderRadius: '20px', fontWeight: 'bold', border: '2px solid white' }}>Signup</Link>
                    </div>
                )}

                <button onClick={toggleTheme} style={{ background: 'transparent', color: 'inherit', display: 'flex', alignItems: 'center' }}>
                    {theme === 'light' ?
                        <Sun size={28} className="rotate-center" color="#e67e22" fill="#e67e22" /> :
                        <Moon size={28} className="slide-top" color="#f1c40f" fill="#f1c40f" />
                    }
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
