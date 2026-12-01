/* eslint-disable react/prop-types */
import Slider from 'react-slick';
import { FiChevronLeft, FiChevronRight, FiExternalLink, FiLock } from 'react-icons/fi';
import {
  SiCss3,
  SiHtml5,
  SiHubspot,
  SiJavascript,
  SiMongodb,
  SiMongoose,
  SiNestjs,
  SiNodedotjs,
  SiPhp,
  SiPython,
  SiReact,
  SiSqlite,
  SiSwagger,
  SiTypescript,
} from 'react-icons/si';
import styles from './Project.module.css';
import DataProject from './data-project.json';
import '../../App.css';

const TECH_ICONS = {
  'NestJS': SiNestjs,
  'TypeScript': SiTypescript,
  'HubSpot UI Extensions': SiHubspot,
  'HubSpot CMS': SiHubspot,
  'HTML': SiHtml5,
  'CSS': SiCss3,
  'JavaScript': SiJavascript,
  'MongoDB': SiMongodb,
  'Mongoose': SiMongoose,
  'Swagger': SiSwagger,
  'React': SiReact,
  'Node.js': SiNodedotjs,
  'Python': SiPython,
  'PHP': SiPhp,
  'HubSpot': SiHubspot,
  'SQLite': SiSqlite,
};

const Arrow = ({ direction, onClick }) => (
  <button
    type='button'
    aria-label={direction === 'prev' ? 'Projeto anterior' : 'Próximo projeto'}
    className={`${styles.arrow} ${
      direction === 'prev' ? styles.arrowPrev : styles.arrowNext
    }`}
    onClick={onClick}
  >
    {direction === 'prev' ? <FiChevronLeft /> : <FiChevronRight />}
  </button>
);

const total = String(DataProject.length).padStart(2, '0');

const Card = () => {
  const settings = {
    dots: true,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    prevArrow: <Arrow direction='prev' />,
    nextArrow: <Arrow direction='next' />,
    responsive: [{ breakpoint: 768, settings: { arrows: false } }],
  };

  return (
    <div className={styles.sliderContainer}>
      <Slider {...settings}>
        {DataProject.map((project, index) => (
          <div key={project.id}>
            <article className={styles.slide}>
              <div
                className={`${styles.imageWrapper} ${
                  project.imageFit === 'contain' ? styles.contain : ''
                }`}
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`Tela do projeto ${project.title}`}
                    loading='lazy'
                  />
                ) : (
                  <div className={styles.imagePlaceholder} aria-hidden='true'>
                    {(() => {
                      const MainIcon = TECH_ICONS[project.technologies[0]];
                      return MainIcon ? <MainIcon /> : null;
                    })()}
                    <span>{project.title}</span>
                    <small>{project.subtitle}</small>
                  </div>
                )}
              </div>

              <div className={styles.content}>
                <div className={styles.meta}>
                  <span className={styles.counter}>
                    {String(index + 1).padStart(2, '0')} / {total}
                  </span>
                  <span className={styles.type}>{project.type}</span>
                </div>

                <div className={styles.titles}>
                  <h3>{project.title}</h3>
                  <p>{project.subtitle}</p>
                </div>

                <p className={styles.description}>{project.description}</p>

                <ul className={styles.techList}>
                  {project.technologies.map((tech) => {
                    const Icon = TECH_ICONS[tech];
                    return (
                      <li key={tech}>
                        {Icon && <Icon aria-hidden='true' />}
                        {tech}
                      </li>
                    );
                  })}
                </ul>

                <div className={styles.actions}>
                  {project.link ? (
                    <a
                      className={styles.primaryLink}
                      href={project.link}
                      target='_blank'
                      rel='noreferrer noopener'
                    >
                      Ver projeto <FiExternalLink aria-hidden='true' />
                    </a>
                  ) : (
                    <span className={styles.internal}>
                      <FiLock aria-hidden='true' /> Projeto interno do cliente
                    </span>
                  )}
                  {project.companyLink && (
                    <a
                      className={styles.secondaryLink}
                      href={project.companyLink}
                      target='_blank'
                      rel='noreferrer noopener'
                    >
                      Site da empresa <FiExternalLink aria-hidden='true' />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Card;
