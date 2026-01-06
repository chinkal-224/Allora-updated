import { useState, useEffect } from 'react';
import '../styles/rabbit.css';

const Rabbit = () => {
    const [key, setKey] = useState(0);
    const [direction, setDirection] = useState('left'); // 'left' or 'right'

    // Restart animation and toggle direction
    useEffect(() => {
        const timer = setInterval(() => {
            setDirection(prev => prev === 'left' ? 'right' : 'left');
            setKey(prev => prev + 1);
        }, 12000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div key={key} className={`rabbit-container ${direction}`}>
            <div className="css-rabbit">
                <div className="rabbit-body"></div>
                <div className="rabbit-head">
                    <div className="ear left"></div>
                    <div className="ear right"></div>
                    <div className="eye"></div>
                </div>
                <div className="tail"></div>
                <div className="rabbit-legs">
                    <div className="leg front"></div>
                    <div className="leg back"></div>
                </div>
                <div className="rabbit-wave">👋</div>
            </div>
        </div>
    );
};

export default Rabbit;
