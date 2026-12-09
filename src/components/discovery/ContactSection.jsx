import styles from "../../assets/css/discovery/ContactSection.module.css";
import {
  contactEmail,
  useContactForm,
} from "../../hooks/discovery/useContactForm.js";

function ContactSection() {
  const handleSubmit = useContactForm();

  return (
    <section
      className={styles.section}
      id="contact"
      aria-labelledby="contact-title"
    >
      <header className={styles.header}>
        <p className={styles.eyebrow}>Let's talk over something good</p>
        <h2 id="contact-title">Pull up a chair.</h2>
        <p>Recipe questions, kitchen stories, or just a hello. We’re all ears.</p>
      </header>

      <div className={styles.layout}>
        <div className={styles.infoColumn}>
          <aside className={styles.infoCard}>
            <h3>
              A real team.
              <br />A shared love of food.
            </h3>
            <p>
              Have a question or an idea? Tell us what’s simmering — we’d love
              to hear from you.
            </p>
            <a className={styles.email} href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
            <p className={styles.note}>
              Submitting the form opens a message in your email app.
            </p>
          </aside>

          <div className={styles.recipeNote}>
            <p className={styles.eyebrow}>A little something to know</p>
            <h3>Have a recipe to share?</h3>
            <p>
              Family classics and happy accidents are welcome. Tell us the story
              behind your favorite dish.
            </p>
          </div>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <h3>Send a little note</h3>

          <div className={styles.fieldGrid}>
            <label className={styles.field}>
              <span>Your name</span>
              <input
                autoComplete="name"
                maxLength={100}
                name="name"
                placeholder="Alex Morgan"
                required
              />
            </label>

            <label className={styles.field}>
              <span>Email address</span>
              <input
                autoComplete="email"
                maxLength={254}
                name="email"
                placeholder="alex@example.com"
                required
                type="email"
              />
            </label>
          </div>

          <label className={styles.field}>
            <span>What’s on your mind?</span>
            <select name="topic" defaultValue="General hello">
              <option>General hello</option>
              <option>Recipe question</option>
              <option>Share a recipe</option>
              <option>Other</option>
            </select>
          </label>

          <label className={styles.field}>
            <span>Your message</span>
            <textarea
              maxLength={1000}
              name="message"
              placeholder="Tell us what’s cooking..."
              required
              rows={5}
            />
          </label>

          <button className={styles.submit} type="submit">
            Open email app{" "}
            <i
              className="fa-solid fa-arrow-up-right-from-square"
              aria-hidden="true"
            ></i>
          </button>
        </form>
      </div>
    </section>
  );
}

export default ContactSection;
