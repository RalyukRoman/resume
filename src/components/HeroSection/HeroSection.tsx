import type { HeroData }               from '../../data';
import { Avatar }                      from '../Avatar';
import { heroSectionStyles as styles } from './HeroSection.styles';

// region -------- Interfaces --------
export interface HeroSectionProps {
  data: HeroData;
}
// endregion

export function HeroSection({ data }: HeroSectionProps) {
  return (
    <section className={styles.section} aria-labelledby="hero-heading">
      <div className={styles.layout}>
        <Avatar
          src={data.avatar.src}
          alt={data.avatar.alt}
          name={data.fullName}
          size="lg"
        />

        <div className={styles.content}>
          <h1 id="hero-heading" className={styles.name}>
            {data.fullName}
          </h1>

          <p className={styles.role}>{data.role}</p>

          <span className={styles.divider} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}