import type { HeroData, SocialLink }   from '../../data';
import { Avatar }                      from '../Avatar';
import { SocialLinks }                 from '../SocialLinks';
import { heroSectionStyles as styles } from './HeroSection.styles';

// region -------- Interfaces --------
export interface HeroSectionProps {
  data:     HeroData;
  socials?: SocialLink[];
}
// endregion

export function HeroSection({ data, socials }: HeroSectionProps) {
  const socialLinks = socials ?? data.socials ?? [];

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

          {socialLinks.length > 0 && (
            <SocialLinks
              items={socialLinks}
              size="sm"
              className={styles.desktopSocials}
            />
          )}
        </div>
      </div>

      {socialLinks.length > 0 && (
        <div className={styles.mobileSocials}>
          <SocialLinks items={socialLinks} size="md" />
        </div>
      )}
    </section>
  );
}