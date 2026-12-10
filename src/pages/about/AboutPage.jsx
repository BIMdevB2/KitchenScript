import AboutSection from "../../components/discovery/AboutSection.jsx";
import styles from "../../assets/css/discovery/HomePage.module.css";

function AboutPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <AboutSection />
      </div>
    </div>
  );
}

export default AboutPage;