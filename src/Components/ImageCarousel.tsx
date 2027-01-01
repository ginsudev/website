import { useEffect, useState } from 'react'

interface ImageCarouselProps {
  images: string[]
  alt?: string
}

export default function ImageCarousel({ images, alt = 'Screenshot' }: ImageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  useEffect(() => {
    if (activeIndex === null) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null)
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % images.length))
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev === null ? null : (prev - 1 + images.length) % images.length))
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeIndex, images.length])

  if (!images || images.length === 0) {
    return null
  }

  const isSingle = images.length === 1

  return (
    <div className='ios-carousel-wrapper'>
      <div className={isSingle ? 'ios-carousel-track ios-carousel-track--single' : 'ios-carousel-track'}>
        {images.map((image, index) => (
          <button
            key={image}
            type='button'
            className='ios-carousel-item'
            onClick={() => setActiveIndex(index)}
            aria-label={`View ${alt} ${index + 1} full size`}
          >
            <img src={image} alt={`${alt} ${index + 1}`} loading='lazy' />
          </button>
        ))}
      </div>
      <p className='ios-carousel-hint'>
        {isSingle ? 'Tap screenshot to enlarge' : `Swipe or scroll • Tap any screenshot to enlarge (${images.length} images)`}
      </p>

      {activeIndex !== null && (
        <div
          className='ios-lightbox-backdrop'
          role='dialog'
          aria-modal='true'
          aria-label={`${alt} ${activeIndex + 1} of ${images.length}`}
          onClick={() => setActiveIndex(null)}
        >
          <div className='ios-lightbox-toolbar' onClick={(e) => e.stopPropagation()}>
            <span>
              {activeIndex + 1} / {images.length}
            </span>
            <button type='button' className='ios-lightbox-btn' onClick={() => setActiveIndex(null)}>
              Done
            </button>
          </div>
          <div className='ios-lightbox-stage' onClick={(e) => e.stopPropagation()}>
            {!isSingle && (
              <button
                type='button'
                className='ios-lightbox-btn'
                onClick={() => setActiveIndex((activeIndex - 1 + images.length) % images.length)}
                aria-label='Previous screenshot'
              >
                ‹
              </button>
            )}
            <img
              src={images[activeIndex]}
              alt={`${alt} ${activeIndex + 1}`}
              className='ios-lightbox-image'
            />
            {!isSingle && (
              <button
                type='button'
                className='ios-lightbox-btn'
                onClick={() => setActiveIndex((activeIndex + 1) % images.length)}
                aria-label='Next screenshot'
              >
                ›
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
