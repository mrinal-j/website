import styles from './AboutHero.module.css'

export function AboutHero() {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        <img
          src="/images/about-hero-01.webp"
          alt="Mrinal in cap and gown at her Parsons School of Design graduation"
          className={styles.photo}
          width="1200"
          height="1600"
        />

        <div className={styles.intro}>
          <h1 className={styles.heading}>Hi, I&rsquo;m Mrinal!</h1>

          <p className={styles.body}>
            I am a New York-based brand designer and strategist with experience
            across mission-driven organizations, B2B, D2C and&nbsp;retail.
          </p>
          <p className={styles.body}>
            Working end-to-end, from research and strategy to brand systems,
            campaigns and communications, I help organizations determine what
            they stand for and how to communicate that effectively. I am drawn
            to design that genuinely changes how people think, act, and
            experience the&nbsp;world.
          </p>
          <p className={styles.body}>
            Most recently, I led brand and visual design for a system-wide
            reform effort at the United Nations Executive Office of the
            Secretary-General, making complex institutional work feel&nbsp;clearer.
          </p>
        </div>
      </div>
    </section>
  )
}
