import React, { useState, useEffect } from 'react';

const GridVisualizer = () => {
  const [showGrid, setShowGrid] = useState(false);   // 그리드 가이드 상태
  const [showBorder, setShowBorder] = useState(false); // 전체 보더 상태
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleKeyDown = (e) => {
      // 1. Shift + G : 그리드 가이드 토글
      if (e.shiftKey && e.key.toLowerCase() === 'g') {
        setShowGrid((prev) => !prev);
      }
      
      // 2. Shift + F : 전체 영역 보더 토글
      if (e.shiftKey && e.key.toLowerCase() === 'f') {
        setShowBorder((prev) => !prev);
      }
    };

    const handleResize = () => setWindowWidth(window.innerWidth);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const getColumnCount = () => {
    if (windowWidth < 768) return 4;
    if (windowWidth < 1024) return 8;
    return 12;
  };

  const columnCount = getColumnCount();

  return (
    <>
      {/* 전체 영역 보더 스타일 주입 */}
      {showBorder && (
        <style>
          {`
            * {
              outline: 1px solid red !important;
            }
          `}
        </style>
      )}

      {/* 그리드 가이드 UI */}
      {showGrid && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100vh',
          pointerEvents: 'none', 
          zIndex: 9999,
          padding: '0 var(--m-side)',
          display: 'grid',
          gridTemplateColumns: `repeat(${columnCount}, 1fr)`,
          columnGap: 'var(--gutter)'
        }}>
          {[...Array(columnCount)].map((_, i) => (
            <div key={i} style={{
              backgroundColor: 'rgba(255, 0, 0, 0.05)', 
              borderLeft: '1px solid rgba(255, 0, 0, 0.1)',
              borderRight: '1px solid rgba(255, 0, 0, 0.1)',
              height: '100%'
            }} />
          ))}
        </div>
      )}
    </>
  );
};

export default GridVisualizer;