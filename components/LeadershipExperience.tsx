import styles from './LeadershipExperience.module.css';

export function CommunicationGraphic() {
  return (
    <div className={styles.communication} aria-label="Communication skills in practice">
      <span className={styles.eyebrow}>ENGLISH IN ACTION</span>
      <div className={styles.wave} aria-hidden="true">
        {[18,32,52,27,69,42,88,56,33,62,25,48,19].map((height, i) =>
          <span key={i} style={{height, animationDelay: `${i * 90}ms`}} />
        )}
      </div>
      <div className={styles.prompt}>Making a suggestion in a discussion</div>
      <div className={styles.bubble}>“May I share an idea?”</div>
      <div className={styles.skills}><span>Clarity</span><span>Confidence</span><span>Expression</span></div>
    </div>
  );
}

export function DirectorMessage() {
  return (
    <section id="director-message" className="p9-shell" aria-labelledby="director-heading">
      <div className={styles.director}>
        <div className={styles.directorIntro}>
          <span className={styles.eyebrow}>FROM OUR LEADERSHIP</span>
          <h2 id="director-heading">A message from our Managing Director</h2>
          <figure className={styles.portrait}>
            <img src="/media/leadership/managing-director.jpg" alt="Managing Director of Pragya Academy" width={200} height={200} loading="lazy" decoding="async" />
            <figcaption><strong>Priyadharshini Jayadurga</strong><span>Managing Director</span><span>Pragya Academy</span></figcaption>
          </figure>
        </div>
        <div className={styles.letter}>
          <p>At Pragya Academy, we believe that education should prepare people for life, not just examinations. Every learner deserves the opportunity to develop the skills and confidence needed to pursue their ambitions, wherever they may begin.</p>
          <p>Our focus is on making learning practical, relevant and meaningful. Whether it is exploring emerging technologies, improving English communication, or preparing for a professional certification, we want our learners to understand what they learn and feel confident applying it.</p>
          <p>Through our programmes, workshops and institutional outreach, we aim to bring quality learning opportunities closer to our community. I warmly welcome you to Pragya Academy and look forward to being part of your learning journey.</p>
          
        </div>
      </div>
    </section>
  );
}
