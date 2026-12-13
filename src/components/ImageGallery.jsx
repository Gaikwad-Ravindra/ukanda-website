import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Images, X } from 'lucide-react'
import { galleryCategories, galleryImages } from '../data/gallery.js'
import SectionHeading from './SectionHeading.jsx'

function ImageLightbox({ images, index, onClose, onSelect }) {
  const image = images[index]

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onSelect((index - 1 + images.length) % images.length)
      if (event.key === 'ArrowRight') onSelect((index + 1) % images.length)
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.classList.add('dialog-open')
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.classList.remove('dialog-open')
    }
  }, [images.length, index, onClose, onSelect])

  return (
    <div className="dialog-backdrop lightbox-backdrop" onMouseDown={onClose}>
      <div
        className="media-dialog lightbox-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={`Gallery image ${index + 1} of ${images.length}`}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Close image">
          <X size={21} />
        </button>
        <button
          className="lightbox-arrow lightbox-previous"
          type="button"
          onClick={() => onSelect((index - 1 + images.length) % images.length)}
          aria-label="Previous image"
        >
          <ArrowLeft size={21} />
        </button>
        <img className="lightbox-image" src={image.image} alt={image.title} />
        <button
          className="lightbox-arrow lightbox-next"
          type="button"
          onClick={() => onSelect((index + 1) % images.length)}
          aria-label="Next image"
        >
          <ArrowRight size={21} />
        </button>
        <div className="lightbox-caption">
          <span>
            <strong>{image.title}</strong>
            <small>{image.category} · Illustrative placeholder</small>
          </span>
          <span className="lightbox-count">
            {String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    </div>
  )
}

export default function ImageGallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeImage, setActiveImage] = useState(null)
  const visibleImages =
    activeCategory === 'All'
      ? galleryImages
      : galleryImages.filter((image) => image.category === activeCategory)

  return (
    <section className="section gallery-section" id="images">
      <div className="container">
        <div className="gallery-heading-row">
          <SectionHeading
            eyebrow="A closer look"
            title="Inside our engineering & automation work"
            description="A curated set of illustrative industry images. Replace with approved UKANDA photography when available."
          />
          <span className="gallery-count">
            <Images size={17} aria-hidden="true" />
            {String(visibleImages.length).padStart(2, '0')} images
          </span>
        </div>

        <div className="gallery-filters" aria-label="Filter gallery by category">
          {galleryCategories.map((category) => (
            <button
              className={activeCategory === category ? 'is-selected' : ''}
              type="button"
              key={category}
              onClick={() => {
                setActiveCategory(category)
                setActiveImage(null)
              }}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {visibleImages.map((image, index) => (
            <button
              className={`gallery-tile gallery-tile-${index % 5}`}
              key={image.title}
              type="button"
              onClick={() => setActiveImage(index)}
              aria-label={`View ${image.title}, ${image.category}`}
            >
              <img src={image.image} alt="" loading="lazy" />
              <span className="gallery-tile-overlay">
                <span>{image.category}</span>
                <strong>{image.title}</strong>
              </span>
              <span className="gallery-tile-index">{String(index + 1).padStart(2, '0')}</span>
            </button>
          ))}
        </div>

        <div className="gallery-footer">
          <span>
            Stock imagery is for presentation only; it does not depict verified UKANDA projects.
          </span>
          <button
            className="button button-outline"
            type="button"
            onClick={() => setActiveCategory('All')}
          >
            View all images <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
      {activeImage !== null && (
        <ImageLightbox
          images={visibleImages}
          index={activeImage}
          onClose={() => setActiveImage(null)}
          onSelect={setActiveImage}
        />
      )}
    </section>
  )
}
