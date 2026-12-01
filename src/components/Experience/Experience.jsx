import styles from './Experience.module.css';

const EXPERIENCES = [
  {
    company: 'Mkt4Edu / 4RevOps',
    role: 'Desenvolvedora de Software',
    period: 'Jan 2023 - atual',
    current: true,
    description:
      'Atuo como desenvolvedora de software, com experiência em desenvolvimento full stack, integrações entre sistemas e automação de processos. Desenvolvo APIs, interfaces web e soluções que conectam diferentes plataformas, aplicando boas práticas de arquitetura de software e regras de negócio.',
    projects: ['ESPM', 'UCB', 'Dom Bosco'],
  },
  {
    company: 'SPIN Tecnologia',
    role: 'Estagiária Front-end',
    period: 'Ago 2022 - Jan 2023 (6 meses)',
    description:
      'Atuei como estagiária de desenvolvimento Front-end, utilizando HTML, CSS, React.js e Next.js.',
  },
];

const Experience = () => {
  return (
    <section id='experiencias' className={styles.experienceSection}>
      <div className='container'>
        <h2 className='titleLine'>Experiências</h2>

        <ol className={styles.timeline}>
          {EXPERIENCES.map((exp) => (
            <li
              key={exp.company}
              className={`${styles.item} ${exp.current ? styles.current : ''}`}
            >
              <span className={styles.dot} aria-hidden='true' />

              <div className={styles.card}>
                <div className={styles.top}>
                  <div>
                    <h3>{exp.role}</h3>
                    <p className={styles.company}>{exp.company}</p>
                  </div>
                  <span className={styles.period}>
                    {exp.current && <span className={styles.badge}>Atual</span>}
                    {exp.period}
                  </span>
                </div>

                <p className={styles.description}>{exp.description}</p>

                {exp.projects && (
                  <p className={styles.projects}>
                    Projetos:{' '}
                    {exp.projects.map((project, i) => (
                      <span key={project}>
                        <a href='#projetos'>{project}</a>
                        {i < exp.projects.length - 1 && ', '}
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
