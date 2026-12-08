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
        <div className={`row text-light text-start p-3 rounded-3 ${styles.heroBanner}`}>
            <div className={`col-12 col-md-6`}>
                <p>$ npm run cook --fresh</p>
                <p>A little inspiration.</p>
                <p>A lot of good food.</p>
                <p>Your everyday recipe book, with a fresh perspective</p>
                <form className={`w-100 rounded-3 ${styles.heroLeft}`} onSubmit={handleExplore}>
                    <input
                        type="search"
                        aria-label="What are you craving today?"
                        className={`p-3 rounded-3 ${styles.heroInput}`}
                        placeholder="What are you craving today ?"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                    />
                    <button type="submit" className={`rounded-3 ${styles.heroButton}`}>Explore</button>
                </form>
            </div>
            <div className={`col-12 col-md-6 ${styles.heroRight}`}></div>
        </div>
    );
}

export default HeroSection;