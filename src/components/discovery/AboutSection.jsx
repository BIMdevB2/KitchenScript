import recipeImage from "../../assets/Image-Recette.jpg";
import styles from "../../assets/css/discovery/AboutSection.module.css";
import { principles } from "../../mocks/principles";

function AboutSection() {
  return (
    <section className={styles.section} id="about" aria-labelledby="about-title">
      <div className={styles.intro}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>A recipe book with a little soul</p>
          <h2 id="about-title">
            Less scrolling.
            <br />
            More stirring.
          </h2>
          <p className={styles.tagline}>
            We believe the best things happen around a table.
          </p>
          <p>
            KitchenScript is a quieter corner of the internet to discover
            recipes, save what you love, and build a cooking ritual that feels
            like you.
          </p>
          <p>
            From seasonal ideas to weeknight favorites, find something good and
            make it your own.
          </p>
        </div>
        <img
          className={styles.image}
          src={recipeImage}
          alt="A colorful homemade meal ready to share"
          loading="lazy"
        />
      </div>

      <div className={styles.principles}>
        <p className={styles.eyebrow}>Our everyday ingredients</p>
        <div className={styles.principleGrid}>
          {principles.map(({ number, title, description }) => (
            <article className={styles.principle} key={number}>
              <span className={styles.number}>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
