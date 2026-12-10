import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import HeroSection from "../../components/discovery/HeroSection.jsx";
import FilterBar from "../../components/discovery/FilterBar.jsx";
import DiscoveryMealGrid from "../../components/discovery/DiscoveryMealGrid.jsx";
import AboutSection from "../../components/discovery/AboutSection.jsx";
import ContactSection from "../../components/discovery/ContactSection.jsx";
import styles from "../../assets/css/discovery/HomePage.module.css";
import ServerErrorPage from "../error/ServerErrorPage.jsx";

function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [hasServerError, setHasServerError] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const sectionId = location.hash.slice(1);
    if (!sectionId) return;

    document.getElementById(sectionId)?.scrollIntoView();
  }, [location.hash]);

  if (hasServerError) {
    return <ServerErrorPage />;
  }

  function handleSelectCategory(categoryName) {
    setSelectedCategory((prev) => (prev === categoryName ? "" : categoryName));
  }

  return (
    <section className={styles.page}>
      <div className={styles.container}>
        <div className={styles.heroSection}>
          <HeroSection />
        </div>

        <div className={styles.filterBar}>
          <div className={styles.filterBarText}>
            <p>A little of everything</p>
          </div>
          <FilterBar
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
            onServerError={() => setHasServerError(true)}
          />
        </div>

        <section className={styles.recipesSection}>
          <header className={styles.sectionHeader}>
            <div>
              <h2>Fresh from the kitchen</h2>
              <p>
                {selectedCategory
                  ? `Fresh picks in ${selectedCategory}.`
                  : "Seasonal favorites and weeknight keepers, all in one place."}
              </p>
            </div>
          </header>

          <DiscoveryMealGrid
            selectedCategory={selectedCategory}
            limit={6}
            onServerError={() => setHasServerError(true)}
          />
        </section>

        <AboutSection />
        <ContactSection />
      </div>
    </section>
  );
}

export default HomePage;