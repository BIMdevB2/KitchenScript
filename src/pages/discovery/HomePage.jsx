// src/pages/discovery/HomePage.jsx
import { useState } from "react";
import HeroSection from "../../components/discovery/HeroSection.jsx";
import FilterBar from "../../components/discovery/FilterBar.jsx";
import DiscoveryMealGrid from "../../components/discovery/DiscoveryMealGrid.jsx";

function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("");

  function handleSelectCategory(categoryName) {
    setSelectedCategory((prev) => (prev === categoryName ? "" : categoryName));
  }

  return (
    <section>
      <div className="container">
        <HeroSection />

        <FilterBar
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
        />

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