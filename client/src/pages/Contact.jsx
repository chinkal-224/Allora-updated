import { motion } from 'framer-motion';
import { Mail, Heart } from 'lucide-react';

const Contact = () => {
    return (
        <div style={{ padding: '4rem', maxWidth: '800px', margin: '0 auto', textAlign: 'center', background: 'var(--card-bg)', borderRadius: '30px', backdropFilter: 'blur(10px)', marginTop: '2rem' }}>
            <motion.h1
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                style={{ fontSize: '3rem', marginBottom: '2rem' }}
            >
                Get in Touch 💌
            </motion.h1>

            <p style={{ fontSize: '1.3rem', marginBottom: '2rem' }}>
                We would love to hear from you! Whether you have feedback, a story to share, or just need someone to say hello to.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '1.5rem', background: 'rgba(255,255,255,0.3)', padding: '1rem 2rem', borderRadius: '50px' }}>
                    <Mail size={32} />
                    <span>support@allora.com</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '1.5rem', background: 'rgba(255,255,255,0.3)', padding: '1rem 2rem', borderRadius: '50px' }}>
                    <Heart size={32} color="red" fill="red" />
                    <span>Made with Love for You</span>
                </div>
            </div>

            <p style={{ marginTop: '3rem', opacity: 0.8 }}>
                "You are never alone on this journey."
            </p>
        </div>
    );
};

export default Contact;
