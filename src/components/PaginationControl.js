import React, { useState, useEffect } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import './PaginationControl.css';

function PaginationControl({ 
  currentPage, 
  totalPages, 
  pageNames,
  onPrevPage, 
  onNextPage, 
  onGoToPage 
}) {
  const [showArrows, setShowArrows] = useState(false);

  useEffect(() => {
    let hideTimer;
    const handleMouseMove = () => {
      setShowArrows(true);
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        setShowArrows(false);
      }, 3000);
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <>
      {/* Floating Arrow Buttons */}
      <div className={`floating-arrows ${showArrows ? 'visible' : ''}`}>
        <button 
          className="floating-arrow-btn prev-arrow" 
          onClick={onPrevPage}
          aria-label="Previous page"
          title="Previous page"
        >
          <FiChevronLeft />
        </button>
        <button 
          className="floating-arrow-btn next-arrow" 
          onClick={onNextPage}
          aria-label="Next page"
          title="Next page"
        >
          <FiChevronRight />
        </button>
      </div>

      {/* Footer with dots and page info */}
      <div className="pagination-control-wrapper">
        <div className="pagination-control">
          <div className="pagination-info">
            <div className="page-dots">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={pageNames[idx]}
                  className={`page-dot ${idx === currentPage ? 'active' : ''}`}
                  onClick={() => onGoToPage(idx)}
                  title={pageNames[idx]}
                  aria-label={`Go to ${pageNames[idx]} page`}
                  aria-pressed={idx === currentPage}
                />
              ))}
            </div>
            <p className="page-info">{pageNames[currentPage]} • {currentPage + 1}/{totalPages}</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default PaginationControl;
