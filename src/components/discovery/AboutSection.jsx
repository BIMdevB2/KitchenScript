import recipeImage from "../../assets/Image-Recette.jpg";
import styles from "../../assets/css/discovery/AboutSection.module.css";

const principles = [
  {
    number: "01",
    title: "Real food, real life.",
    description:
      "No twenty-step Tuesday dinners. Just thoughtful recipes that work in a real kitchen.",
  },
  {
    number: "02",
    title: "Keep it seasonal.",
    description:
      "Follow what's fresh. Let good ingredients do a little more of the talking.",
  },
  {
    number: "03",
    title: "Make it yours.",
    description:
      "Swap an ingredient. Add more lemon. The best recipes leave room for your story.",
  },
];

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
