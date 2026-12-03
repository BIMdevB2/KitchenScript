import HeroSection from '../../components/discovery/HeroSection.jsx';
import FilterBar from '../../components/discovery/FilterBar.jsx';

function HomePage() {
    return (
        <section>
            <div className="container">

            <p>div container</p>

                <HeroSection />

                <FilterBar />

                <p>texte</p>

                <p><strong><i>recettes populaires</i></strong></p>

            </div>
        </section>
    )
}

export default HomePage;