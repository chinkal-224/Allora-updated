import { motion } from 'framer-motion';

const About = () => {
    return (
        <div style={{ padding: '4rem', maxWidth: '900px', margin: '0 auto', textAlign: 'center', background: 'var(--card-bg)', borderRadius: '30px', backdropFilter: 'blur(10px)', marginTop: '2rem' }}>
            <motion.h1
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                style={{ fontSize: '3rem', marginBottom: '2rem' }}
            >
                About ALLORA 🦋
            </motion.h1>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                style={{ fontSize: '1.2rem', lineHeight: '1.8' }}
            >
                <p>
                    Welcome to <strong>ALLORA</strong>, your sanctuary for mental wellness and emotional clarity.
                    In a world that never stops moving, we believe in the power of pausing to listen to yourself.
                </p>
                <br />
                <p>
                    Allora is more than just a diary; it is a companion that listens without judgment.
                    Whether you are feeling the warmth of happiness or the weight of sadness,
                    we are here to help you tune into your emotions through writing and music.
                </p>
                <br />
                <p>
                    Our mission is to empower you to understand your emotional patterns,
                    find solace in expression, and discover the rhythm of your own soul.
                </p>
            </motion.div>
        </div>
    );
};

export default About;
