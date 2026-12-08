import { useState } from 'react';
import { useNavigate } from 'react-router';
import styles from '../../assets/css/discovery/HeroSection.module.css';

function HeroSection() {
    const [query, setQuery] = useState('');
    const navigate = useNavigate();

    function handleExplore(event) {
        event.preventDefault();
        const searchQuery = query.trim();
        navigate(searchQuery ? `/search?q=${searchQuery}` : '/search');
    }

    return(
        <div className={styles.heroBanner}>
            <div className={styles.heroContent}>
                <p className={styles.command}>$ npm run cook --fresh</p>
                <h1>A little inspiration.<br />A lot of good food.</h1>
                <p className={styles.description}>Your everyday recipe book, with a fresh perspective.</p>
                <form className={styles.heroSearch} onSubmit={handleExplore}>
                    <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                    <input
                        type="search"
                        aria-label="What are you craving today?"
                        className={styles.heroInput}
                        placeholder="What are you craving today ?"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                    />
                    <button type="submit" className={styles.heroButton}>
                        Explore
                    </button>
                </form>
                <p className={styles.footnote}>Seasonal recipes <span>/</span> everyday joy</p>
            </div>
            <div
                className={styles.heroImage}
                role="img"
                aria-label="A freshly prepared meal on the table"
            >
                <span className={styles.imageCaption}>
                    The Sunday table
                </span>
            </div>
        </div>
    );
}

export default HeroSection;