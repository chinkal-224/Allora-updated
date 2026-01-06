import { motion } from 'framer-motion';
import { useContext, useState, useEffect } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';
import { useNavigate } from 'react-router-dom';
import Rabbit from '../components/Rabbit';
import '../styles/rabbit.css';

// The 6 specific mood emojis from Explore page
const emojis = ['😊', '😢', '🤩', '😡', '😌', '🥰'];

const Home = () => {
    const { theme } = useContext(ThemeContext);
    const navigate = useNavigate();
    const [emojiIndex, setEmojiIndex] = useState(0);

    // Cycle emojis every 2 seconds to match bounce
    useEffect(() => {
        const interval = setInterval(() => {
            setEmojiIndex((prev) => (prev + 1) % emojis.length);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div style={{ minHeight: '90vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>

            {/* Rabbit only in Light theme */}
            {theme === 'light' && <Rabbit />}

            <motion.div
                key={emojiIndex} // Key change triggers re-render animation if needed, but css bounce is continuous
                initial={{ opacity: 0.8, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
            >
                {/* Always show the mood emoji, never the rocket */}
                <div style={{ fontSize: '8rem', marginBottom: '1rem' }} className="animate-bounce-emoji">
                    {emojis[emojiIndex]}
                </div>
            </motion.div>

            <motion.h1
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                style={{ fontSize: '3.5rem', marginBottom: '1rem', fontWeight: '800', maxWidth: '800px' }}
            >
                Allora - Tune into your emotions
            </motion.h1>

            <motion.p
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                style={{ fontSize: '2rem', marginBottom: '0.5rem', fontWeight: '600' }}
            >
                So what's your thought today?
            </motion.p>

            <motion.p
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                style={{ fontSize: '1.5rem', marginBottom: '2rem', opacity: 0.9 }}
            >
                How was your day today? Share, I'm happy to listen.
            </motion.p>

            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/explore')}
                style={{
                    padding: '1rem 3rem',
                    fontSize: '1.5rem',
                    borderRadius: '50px',
                    background: 'var(--text-color)',
                    color: theme === 'light' ? '#fff' : '#000',
                    backgroundColor: theme === 'light' ? '#ff6b6b' : '#00d2ff',
                    fontWeight: 'bold',
                    boxShadow: '0 10px 20px rgba(0,0,0,0.2)'
                }}
            >
                Get Started ➜
            </motion.button>

        </div>
    );
};

export default Home;
