import { useState }                    from 'react';
import type { HeroData }               from '../../data';
import { heroSectionStyles as styles } from './HeroSection.styles';

interface HeroSectionProps {
  data: HeroData;
}

function getInitials(fullName: string): string {
  return fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function HeroSection({ data }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section className={styles.section} aria-labelledby="hero-heading">
      <div className={styles.layout}>
        <div className={styles.avatarWrapper}>
          {!imgError ? (
            <img
              src={data.avatar.src}
              alt={data.avatar.alt}
              className={styles.avatarImage}
              onError={() => setImgError(true)}
            />
          ) : (
            <div className={styles.avatarFallback} aria-label={data.avatar.alt}>
              {getInitials(data.fullName)}
            </div>
          )}
        </div>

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