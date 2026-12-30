import { useEffect, useRef, useState } from 'react';

export default function PhotoGrid({ groups }) {
  const [activeGroup, setActiveGroup] = useState(null);
  const [photoIndexes, setPhotoIndexes] = useState(() => groups.map(() => 0));
  const groupRefs = useRef([]);
  const touchedRef = useRef(false);

  useEffect(() => {
    if (activeGroup === null) return undefined;
    const timer = window.setInterval(() => {
      setPhotoIndexes((current) => current.map((index, groupIndex) => groupIndex === activeGroup ? (index + 1) % groups[groupIndex].photos.length : index));
    }, 1300);
    return () => window.clearInterval(timer);
  }, [activeGroup, groups]);

  useEffect(() => {
    if (!window.matchMedia('(hover: none)').matches || !('IntersectionObserver' in window)) return undefined;
    const ratios = new Map();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => ratios.set(Number(entry.target.dataset.galleryIndex), entry.intersectionRatio));
      let mostVisible = null;
      let bestRatio = 0.6;
      ratios.forEach((ratio, index) => {
        if (ratio >= bestRatio) { mostVisible = index; bestRatio = ratio; }
      });
      if (!touchedRef.current) setActiveGroup(mostVisible);
    }, { threshold: [0, 0.6, 0.8, 1] });
    groupRefs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, [groups.length]);

  function selectGroup(index) {
    if (!window.matchMedia('(hover: none)').matches) return;
    touchedRef.current = true;
    setActiveGroup(index);
    setPhotoIndexes((current) => current.map((photoIndex, groupIndex) => groupIndex === index ? (photoIndex + 1) % groups[index].photos.length : photoIndex));
  }

  return <div className="photo-grid">{groups.map((group, groupIndex) => {
    const photo = group.photos[photoIndexes[groupIndex] % group.photos.length];
    return <button key={group.label} ref={(node) => { groupRefs.current[groupIndex] = node; }} data-gallery-index={groupIndex} className={`photo-grid-card${activeGroup === groupIndex ? ' is-active' : ''}`} type="button" onMouseEnter={() => { touchedRef.current = false; setActiveGroup(groupIndex); }} onMouseLeave={() => { if (!touchedRef.current) setActiveGroup(null); }} onTouchStart={() => { if (window.matchMedia('(hover: none)').matches) { touchedRef.current = true; setActiveGroup(groupIndex); } }} onClick={() => selectGroup(groupIndex)} aria-label={`${group.label} : ${photo.alt}`}><img src={`/img/${photo.image}`} alt={photo.alt} loading="lazy" /><span>{group.label}</span><i aria-hidden="true">↗</i></button>;
  })}</div>;
}
