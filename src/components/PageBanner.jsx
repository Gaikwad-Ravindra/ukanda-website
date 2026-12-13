import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronRight } from 'lucide-react'
import { motion } from 'motion/react'

export default function PageBanner({
  eyebrow,
  title,
  accentTitle,
  description,
  supporting = 'Built around the actual requirements of your application.',
  image,
  imageAlt = '',
  breadcrumb,
  parentBreadcrumb,
  primaryAction,
  secondaryAction,
  points = ['Application-specific', 'Built around your process'],
  scrollHref,
  scrollLabel = 'Explore below',
  captionTitle = 'Engineered around your application',
  captionSubtitle = 'Software · Electronics · Automation',
  noteTitle = 'Made for your process',
  noteSubtitle = 'Purpose-built engineering solutions',
}) {
  return (
    <section className="hero-section page-hero-section">
      <div className="hero-grid-pattern" aria-hidden="true" />
      <div className="container hero-layout">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <nav className="page-hero-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            {parentBreadcrumb && (
              <>
                <ChevronRight size={13} aria-hidden="true" />
                <a href={parentBreadcrumb.href}>{parentBreadcrumb.label}</a>
              </>
            )}
            <ChevronRight size={13} aria-hidden="true" />
            <span aria-current="page">{breadcrumb || title}</span>
          </nav>

          {eyebrow && (
            <div className="eyebrow hero-eyebrow">
              <span className="eyebrow-dot" />
              {eyebrow}
            </div>
          )}

          <h1>
            {title}
            {accentTitle && (
              <>
                <br />
                <span>{accentTitle}</span>
              </>
            )}
          </h1>

          {description && <p>{description}</p>}
          {supporting && <p className="hero-supporting">{supporting}</p>}

          {(primaryAction || secondaryAction) && (
            <div className="hero-actions">
              {primaryAction && (
                <a className="button button-primary" href={primaryAction.href}>
                  {primaryAction.label} <ArrowRight size={17} aria-hidden="true" />
                </a>
              )}
              {secondaryAction && (
                <a className="button button-outline" href={secondaryAction.href}>
                  {secondaryAction.label} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          )}

          {points?.length > 0 && (
            <div className="hero-points">
              {points.map((point) => (
                <span key={point}>
                  <Check size={15} aria-hidden="true" />
                  {point}
                </span>
              ))}
            </div>
          )}

          {scrollHref && (
            <a className="hero-scroll" href={scrollHref}>
              <span>{scrollLabel}</span>
              <ArrowDown size={15} aria-hidden="true" />
            </a>
          )}
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-image-frame">
            <img
              className="hero-image"
              src={image}
              alt={imageAlt}
              fetchPriority="high"
            />
            <div className="hero-image-shade" />
            <div className="hero-image-caption">
              <span className="caption-mark" />
              <div>
                <strong>{captionTitle}</strong>
                <span>{captionSubtitle}</span>
              </div>
              <ArrowUpRight size={19} aria-hidden="true" />
            </div>
          </div>
          <div className="hero-note">
            <span className="hero-note-icon">
              <Check size={18} aria-hidden="true" />
            </span>
            <span>
              <strong>{noteTitle}</strong>
              <small>{noteSubtitle}</small>
            </span>
          </div>
          <div className="hero-accent hero-accent-blue" aria-hidden="true" />
          <div className="hero-accent hero-accent-green" aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  )
}
