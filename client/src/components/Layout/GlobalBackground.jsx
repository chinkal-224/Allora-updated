import { useContext } from 'react';
import { ThemeContext } from '../../contexts/ThemeContext';
import '../../styles/themes.css';

const GlobalBackground = () => {
    const { theme } = useContext(ThemeContext);

    return (
        <div className="global-background">
            {/* Sun/Moon Wrapper - Animation handled in CSS */}
            <div className={`celestial-body ${theme}`}></div>

            {/* Light Theme Elements */}
            <div className={`nature-scene ${theme === 'light' ? 'visible' : 'hidden'}`}>
                <div className="sun-rays"></div>
                {/* Trees removed */}

                <div className="mushroom-patch">
                    <div className="mush-group-left">
                        <span className="mushroom m-small">🍄</span>
                        <span className="mushroom m-big">🍄</span>
                    </div>
                    <div className="mush-group-right">
                        <span className="mushroom m-big">🍄</span>
                        <span className="mushroom m-small">🍄</span>
                    </div>
                </div>

                <div className="bee bee-1">🐝</div>
                <div className="bee bee-2">🐝</div>
                <div className="black-bird bird-1">🐦‍⬛</div>
                <div className="black-bird bird-2">🐦‍⬛</div>
                <div className="black-bird bird-3">🐦‍⬛</div>
            </div>

            {/* Dark Theme Elements */}
            <div className={`space-scene ${theme === 'dark' ? 'visible' : 'hidden'}`}>
                <div className="star-twinkle s1"></div>
                <div className="star-twinkle s2"></div>
                <div className="star-twinkle s3"></div>
                <div className="shooting-star"></div>
                <div className="shooting-star delay-1"></div>
                <div className="planet-bg p1">🪐</div>
                <div className="planet-bg p2">🌍</div>
            </div>
        </div>
    );
};

export default GlobalBackground;
