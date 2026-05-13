import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../Styles/slider.css'; // Import the external CSS

const RevSlider = ({ slides, autoPlayInterval = 5000, scrollTargetId = 'next-section' }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1: left, 1: right
  const [isPlaying, setIsPlaying] = useState(true);
  const [isScrolling, setIsScrolling] = useState(false);
  const timerRef = useRef(null);
  const touchStartX = useRef(0);

  const totalSlides = slides.length;

  const goToSlide = useCallback((index, dir = 0) => {
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;
    setDirection(dir);
    setCurrentIndex(index);
  }, [totalSlides]);

  const nextSlide = useCallback(() => {
    goToSlide(currentIndex + 1, 1);
  }, [currentIndex, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(currentIndex - 1, -1);
  }, [currentIndex, goToSlide]);

  // Smooth scroll to next section with custom duration
  const scrollToNextSection = () => {
    const nextSection = document.getElementById(scrollTargetId);
    if (nextSection && !isScrolling) {
      setIsScrolling(true);
      
      const startPosition = window.pageYOffset;
      const targetPosition = nextSection.getBoundingClientRect().top + window.pageYOffset - 170;
      const distance = targetPosition - startPosition;
      const duration = 3000; // 3 seconds scroll duration
      let startTime = null;

      const easeInOutCubic = (t) => {
        return t < 0.5
          ? 4 * t * t * t
          : 1 - Math.pow(-2 * t + 2, 3) / 2;
      };

      const animation = (currentTime) => {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        const easeProgress = easeInOutCubic(progress);
        
        window.scrollTo(0, startPosition + (distance * easeProgress));
        
        if (timeElapsed < duration) {
          requestAnimationFrame(animation);
        } else {
          window.scrollTo(0, targetPosition);
          setIsScrolling(false);
        }
      };

      requestAnimationFrame(animation);
    }
  };

  // Auto-play logic
  useEffect(() => {
    if (isPlaying && autoPlayInterval > 0 && !isScrolling) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, autoPlayInterval);
    }
    return () => clearInterval(timerRef.current);
  }, [isPlaying, autoPlayInterval, nextSlide, isScrolling]);

  const pauseAutoPlay = () => setIsPlaying(false);
  const resumeAutoPlay = () => setIsPlaying(true);

  // Touch events for swipe
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    pauseAutoPlay();
  };

  const handleTouchEnd = (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    resumeAutoPlay();
  };

  // Animation variants
  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 1.1,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.8 },
        scale: { duration: 0.8, ease: 'easeOut' },
      },
    },
    exit: (direction) => ({
      x: direction > 0 ? '-100%' : '100%',
      opacity: 0,
      scale: 0.9,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.6 },
        scale: { duration: 0.6 },
      },
    }),
  };

  const textContainerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.4,
        duration: 0.8,
        staggerChildren: 0.2,
      },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.5 },
    },
  };

  const textItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const kenBurnsVariants = {
    initial: { scale: 1 },
    animate: {
      scale: 1.15,
      transition: { duration: 12, ease: 'linear', repeat: Infinity, repeatType: 'reverse' },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.6, delay: 0.6 }
    },
    hover: { 
      scale: 1.05,
      backgroundColor: '#ff3366',
      transition: { duration: 0.2 }
    },
    tap: { scale: 0.95 }
  };

  const currentSlide = slides[currentIndex];

  return (
    <div
      className="rev-slider"
      onMouseEnter={pauseAutoPlay}
      onMouseLeave={resumeAutoPlay}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background Overlay for atmosphere */}
      <div className="rev-overlay" />

      {/* Main Slider Area */}
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="rev-slide"
        >
          {/* Ken Burns Background Image */}
          <motion.div
            variants={kenBurnsVariants}
            initial="initial"
            animate="animate"
            className="rev-background"
            style={{
              backgroundImage: `url(${currentSlide.image})`,
            }}
          />

          {/* Content Layer with Title and Scroll Button */}
          <motion.div
            variants={textContainerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="rev-content"
          >
            <motion.h1 variants={textItemVariants} className="rev-title">
              {currentSlide.title}
            </motion.h1>
            
            {/* Scroll Down Button with loading state */}
            <motion.button
              variants={buttonVariants}
              initial="hidden"
              animate="visible"
              whileHover="hover"
              whileTap="tap"
              className={`rev-scroll-button ${isScrolling ? 'scrolling' : ''}`}
              onClick={scrollToNextSection}
              disabled={isScrolling}
            >
              {isScrolling ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="rev-spinner"
                  >
                    ⟳
                  </motion.div>
                  <span>Scrolling...</span>
                </>
              ) : (
                <>
                  <span className="rev-button-text">View Bank Logs</span>
                  <motion.span
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    className="rev-arrow-icon"
                  >
                    ↓
                  </motion.span>
                </>
              )}
            </motion.button>

            {/* Optional: Simple down arrow indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="rev-scroll-hint"
            >
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                scroll
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="rev-arrow rev-arrow-left"
        onMouseEnter={pauseAutoPlay}
        onMouseLeave={resumeAutoPlay}
        disabled={isScrolling}
      >
        <i className='fas fa-angle-left' />
      </button>
      <button
        onClick={nextSlide}
        className="rev-arrow rev-arrow-right"
        onMouseEnter={pauseAutoPlay}
        onMouseLeave={resumeAutoPlay}
        disabled={isScrolling}
      >
        <i className='fas fa-angle-right' />
      </button>

      {/* Dot Navigation */}
      <div className="rev-dots-container">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => !isScrolling && goToSlide(idx, idx > currentIndex ? 1 : -1)}
            className={`rev-dot ${idx === currentIndex ? 'active' : ''}`}
            aria-label={`Go to slide ${idx + 1}`}
            disabled={isScrolling}
          />
        ))}
      </div>

      {/* Progress Bar */}
      {isPlaying && autoPlayInterval > 0 && !isScrolling && (
        <motion.div
          className="rev-progress-bar"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: autoPlayInterval / 1000, ease: 'linear' }}
          onAnimationComplete={nextSlide}
        />
      )}
    </div>
  );
};

export default RevSlider;