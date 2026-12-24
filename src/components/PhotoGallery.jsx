import { useEffect, useRef, useState } from 'react';

export default function PhotoGallery({ photos, label }) {
  const [active, setActive] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const dialogRef = useRef(null);
  const photo = photos[active];
  const move = (step) => setActive((index) => (index + step + photos.length) % photos.length);

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    dialog.showModal();
    return () => { if (dialog.open) dialog.close(); };
  }, [lightboxOpen]);

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const handleArrowKeys = (event) => {
      if (event.key === 'ArrowLeft') move(-1);
      if (event.key === 'ArrowRight') move(1);
    };
    window.addEventListener('keydown', handleArrowKeys);
    return () => window.removeEventListener('keydown', handleArrowKeys);
  }, [lightboxOpen, photos.length]);

  return (
    <div className="story-gallery">
      <div className="gallery-main">
        <button type="button" className="gallery-open" onClick={() => setLightboxOpen(true)} aria-label={`Agrandir la photo ${active + 1} : ${photo.alt}`}><img src={photo.src} alt={photo.alt} loading="lazy" /></button>
        <button type="button" className="gallery-arrow gallery-prev" onClick={() => move(-1)} aria-label="Photo précédente">←</button>
        <button type="button" className="gallery-arrow gallery-next" onClick={() => move(1)} aria-label="Photo suivante">→</button>
        <span className="gallery-count">{String(active + 1).padStart(2, '0')} <i>/</i> {String(photos.length).padStart(2, '0')}</span>
      </div>
      <div className="gallery-thumbs" aria-label={`Photos : ${label}`}>
        {photos.map((item, index) => <button key={item.src} type="button" className={active === index ? 'is-active' : ''} onClick={() => setActive(index)} aria-label={`Afficher la photo ${index + 1} : ${item.alt}`} aria-pressed={active === index}><img src={item.src} alt="" loading="lazy" /></button>)}
      </div>
      {lightboxOpen && <dialog ref={dialogRef} className="gallery-lightbox" aria-label={label} onClose={() => setLightboxOpen(false)} onClick={(event) => { if (event.target === event.currentTarget) setLightboxOpen(false); }}>
        <div className="lightbox-heading"><span>{label}</span><button type="button" className="lightbox-close" onClick={() => setLightboxOpen(false)} aria-label="Fermer la galerie">×</button></div>
        <div className="lightbox-image"><img src={photo.src} alt={photo.alt} /><button type="button" className="gallery-arrow gallery-prev" onClick={() => move(-1)} aria-label="Photo précédente">←</button><button type="button" className="gallery-arrow gallery-next" onClick={() => move(1)} aria-label="Photo suivante">→</button></div>
        <p className="lightbox-count">{String(active + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')} · {photo.alt}</p>
      </dialog>}
    </div>
  );
}
