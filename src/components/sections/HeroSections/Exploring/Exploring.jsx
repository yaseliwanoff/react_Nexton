import { useState, useEffect, useRef, useCallback } from "react";
import ExploringBlock from "../../../ui/ExploringBlock";
import styles from "./Exploring.module.css";

const exploringBlocks = [
  { "name": "For Men's", "description": "Starting at $24" },
  { "name": "For Women's", "description": "Starting at $19" },
  { "name": "Accessories", "description": "Explore accessories" },
  { "name": "For Men's 2", "description": "Starting at $30" },
  { "name": "For Women's 2", "description": "Starting at $25" },
  { "name": "Accessories 2", "description": "Explore more accessories" },
  { "name": "For Men's 3", "description": "Starting at $35" },
  { "name": "For Women's 3", "description": "Starting at $28" },
  { "name": "Accessories 3", "description": "Premium accessories" },
  { "name": "For Men's 4", "description": "Starting at $40" },
  { "name": "For Women's 4", "description": "Starting at $32" },
  { "name": "Accessories 4", "description": "Luxury collection" },
];

const Exploring = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startPosition, setStartPosition] = useState({ x: 0, translate: 0 });
  const [currentTranslate, setCurrentTranslate] = useState(0);
  const [slideWidth, setSlideWidth] = useState(0);

  const sliderRef = useRef(null);
  const containerRef = useRef(null);
  const animationRef = useRef(null);

  // Рассчитываем ширину слайда (3 блока = 1 слайд)
  const calculateSlideWidth = useCallback(() => {
    if (containerRef.current) {
      const containerWidth = containerRef.current.offsetWidth;
      setSlideWidth(containerWidth);
    }
  }, []);

  useEffect(() => {
    calculateSlideWidth();
    window.addEventListener('resize', calculateSlideWidth);
    
    return () => {
      window.removeEventListener('resize', calculateSlideWidth);
    };
  }, [calculateSlideWidth]);

  const handleDragStart = (event) => {
    event.preventDefault(); // Предотвращаем выделение текста
    setIsDragging(true);
    setStartPosition({
      x: event.clientX,
      translate: currentTranslate
    });
    cancelAnimationFrame(animationRef.current);
    
    if (sliderRef.current) {
      sliderRef.current.style.transition = 'none';
    }
  };

  const handleDrag = (event) => {
    if (!isDragging) return;
    event.preventDefault(); // Предотвращаем выделение текста
    
    const currentX = event.clientX;
    const diffX = currentX - startPosition.x;
    let newTranslate = startPosition.translate + diffX;
    
    // Границы скролла
    const maxTranslate = 0;
    const totalSlides = Math.ceil(exploringBlocks.length / 3);
    const minTranslate = -(slideWidth * (totalSlides - 1));
    
    if (newTranslate > maxTranslate) {
      newTranslate = maxTranslate;
    } else if (newTranslate < minTranslate) {
      newTranslate = minTranslate;
    }
    
    setCurrentTranslate(newTranslate);
    
    // ОБНОВЛЯЕМ ТЕКУЩИЙ СЛАЙД ВО ВРЕМЯ ПЕРЕТАСКИВАНИЯ
    const slideIndex = Math.round(-newTranslate / slideWidth);
    const clampedIndex = Math.max(0, Math.min(slideIndex, totalSlides - 1));
    setCurrentSlide(clampedIndex);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    
    if (sliderRef.current) {
      sliderRef.current.style.transition = 'transform 0.3s ease';
    }
    
    const totalSlides = Math.ceil(exploringBlocks.length / 3);
    const slideIndex = Math.round(-currentTranslate / slideWidth);
    goToSlide(slideIndex);
  };

  const goToSlide = (slideIndex) => {
    const totalSlides = Math.ceil(exploringBlocks.length / 3);
    const clampedIndex = Math.max(0, Math.min(slideIndex, totalSlides - 1));
    
    setCurrentSlide(clampedIndex);
    const newTranslate = -clampedIndex * slideWidth;
    setCurrentTranslate(newTranslate);
  };

  useEffect(() => {
    const handleMouseMove = (event) => {
      if (isDragging) {
        handleDrag(event);
      }
    };
    
    const handleMouseUp = () => {
      if (isDragging) {
        handleDragEnd();
      }
    };
    
    const handleMouseLeave = () => {
      if (isDragging) {
        handleDragEnd();
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationRef.current);
    };
  }, [isDragging]);

  const totalSlides = Math.ceil(exploringBlocks.length / 3);

  return (
    <section className="container">
      <div className={styles.exploring__block}>
        <h2 className={styles.exploring__title}>
          Start exploring. <span>Good things are waiting for you</span>
        </h2>

        <div ref={containerRef} className={styles.slider__container}>
          <div 
            ref={sliderRef}
            className={styles.exploring__wrapper}
            style={{ 
              transform: `translateX(${currentTranslate}px)`,
              cursor: isDragging ? 'grabbing' : 'grab'
            }}
            onMouseDown={handleDragStart}
          >
            {exploringBlocks.map((block, index) => (
              <div 
                key={index}
                className={styles.slide__item}
              >
                <ExploringBlock
                  title={block.name}
                  description={block.description}
                />
              </div>
            ))}
          </div>
        </div>
        
        <div className={styles.sliders}>
          {Array.from({ length: totalSlides }).map((_, index) => (
            <div 
              key={index}
              className={`${styles.slide} ${index === currentSlide ? styles.active : ''}`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Exploring;
