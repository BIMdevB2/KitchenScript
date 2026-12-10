import ContactSection from "../../components/discovery/ContactSection.jsx";
import styles from "../../assets/css/discovery/HomePage.module.css";

function ContactPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <ContactSection />
      </div>
    </div>
  );
}

export default ContactPage;