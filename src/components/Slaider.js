import React, { useState, useEffect, useRef, useCallback } from 'react';
import image1 from '../components/images/1.jpg';
import image2 from '../components/images/2.jpg';
import image3 from '../components/images/3.jpg';
import './Slaider.css';

const Slider = () => {
  const images = [image1, image2, image3];
  const [currentIndex, setCurrentIndex] = useState(0);
  const timerRef = useRef(null); // ссылка на таймер

  const startAutoPlay = useCallback(() => {
    timerRef.current = setInterval(() => {
      setCurrentIndex((i) => (i === images.length - 1 ? 0 : i + 1));
    }, 3000);
  }, [setCurrentIndex, images.length]);

  const stopAutoPlay = useCallback(() => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  }, []);

  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay(); // очищаем при размонтировании
  }, [startAutoPlay, stopAutoPlay]);

  const nextSlide = () => {
    stopAutoPlay();
    setCurrentIndex((i) => (i === images.length - 1 ? 0 : i + 1));
    startAutoPlay();
  };

  const prevSlide = () => {
    stopAutoPlay();
    setCurrentIndex((i) => (i === 0 ? images.length - 1 : i - 1));
    startAutoPlay();
  };

  return (
    <div className="slider">
      <img src={images[currentIndex]} alt={`slide-${currentIndex}`} />
      <div className="button-container">
        <button className="btn prev" onClick={prevSlide} aria-label="Предыдущий">‹</button>
        <button className="btn next" onClick={nextSlide} aria-label="Следующий">›</button>
      </div>
    </div>
  );
};

export default Slider;
