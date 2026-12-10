import pageStyles from "../../assets/css/discovery/HomePage.module.css";
import styles from "../../assets/css/discovery/PrivacyPage.module.css";

const privacyItems = [
  {
    number: "01",
    title: "What we keep",
    description:
      "Your favorites, cooked recipes, and profile preferences stay tied to your session so your kitchen diary works smoothly.",
  },
  {
    number: "02",
    title: "No tracking clutter",
    description:
      "KitchenScript does not sell your data or run third-party advertising trackers while you browse recipes.",
  },
  {
    number: "03",
    title: "Questions or requests",
    description:
      "Want to ask about your data or clear your account details? Reach out anytime and we will take care of it.",
  },
];

function PrivacyPage() {
  return (
    <div className={pageStyles.page}>
      <div className={pageStyles.container}>
        <section className={styles.section} id="privacy" aria-labelledby="privacy-title">
          <header className={styles.header}>
            <p className={styles.eyebrow}>Simple, transparent, respectful</p>
            <h1 id="privacy-title">Your kitchen, your privacy.</h1>
            <p className={styles.subtitle}>
              We only use what is needed to save your favorite recipes and keep
              your cooking experience personal.
            </p>
          </header>

          <div className={styles.gridSection}>
            <p className={styles.eyebrow}>How we handle your data</p>
            <div className={styles.grid}>
              {privacyItems.map(({ number, title, description }) => (
                <article className={styles.card} key={number}>
                  <span className={styles.number}>{number}</span>
                  <h2>{title}</h2>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>

          <aside className={styles.footerNote}>
            <strong>Need anything else?</strong> You can contact our team at{" "}
            <a className={styles.email} href="mailto:hello@kitchenscript.app">
              hello@kitchenscript.app
            </a>{" "}
            for any question regarding your account or saved recipes.
          </aside>
        </section>
      </div>
    </div>
  );
}

export default PrivacyPage;