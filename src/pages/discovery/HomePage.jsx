// src/pages/discovery/HomePage.jsx
import { useState } from "react";
import HeroSection from "../../components/discovery/HeroSection.jsx";
import FilterBar from "../../components/discovery/FilterBar.jsx";
import DiscoveryMealGrid from "../../components/discovery/DiscoveryMealGrid.jsx";
import styles from "../../assets/css/discovery/HomePage.module.css"

function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("");

  function handleSelectCategory(categoryName) {
    setSelectedCategory((prev) => (prev === categoryName ? "" : categoryName));
  }

  return (
    <section>
      <div className="container">
        <div className={`${styles.HeroSection}`}>
            <HeroSection />
        </div>

        
        <div className={`${styles.FilterBar}`}>
            <div className={`${styles.FilterBarText}`}>
                <div><p>A little of everything</p></div>
                <div></div>
            </div>
            <FilterBar
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
            />
        </div>

        <p>
          {selectedCategory
            ? `Fresh from the kitchen — ${selectedCategory}`
            : "Fresh from the kitchen"}
        </p>

        <DiscoveryMealGrid
          selectedCategory={selectedCategory}
          limit={6}
        />
      </div>
    </section>
  );
}

export default HomePage;