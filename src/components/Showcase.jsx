import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Code, Layout, ArrowLeftRight } from 'lucide-react';

export const Showcase = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  return (
    <section className="section" id="showcase" style={{ background: 'var(--color-background)' }}>
      <div className="grid-overlay" />
      <div className="ambient-glow ambient-secondary" style={{ top: '30%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.1 }} />

      <div className="container" style={{ position: 'relative', zIndex: 5 }}>
        
        {/* Title */}
        <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 4rem auto' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff', marginBottom: '1rem', fontFamily: 'var(--font-display)' }}>
            Code to Diagram, <span className="gradient-text">Transformed</span>
          </h2>
          <p style={{ color: 'var(--color-muted)', fontSize: '1.1rem', fontFamily: 'var(--font-body)' }}>
            Stop parsing thousands of lines of SQL or Python classes. Drag the slider to see how Django ERD Studio transforms raw schema code into clear diagrams.
          </p>
        </div>

        {/* Slider Window Container */}
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          style={{
            position: 'relative',
            width: '100%',
            height: '480px',
            borderRadius: '16px',
            border: '1px solid var(--color-border)',
            background: '#040813',
            overflow: 'hidden',
            userSelect: 'none',
            cursor: isDragging ? 'ew-resize' : 'default',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.6)'
          }}
          className="glow-secondary"
        >
          {/* BOTTOM LAYER: "After" ERD Diagram */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              background: '#040812',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem'
            }}
          >
            {/* Visual ERD Mockup */}
            <div style={{ width: '100%', maxWidth: '800px', position: 'relative', display: 'flex', gap: '3rem', justifyContent: 'center' }}>
              {/* Node 1 */}
              <div style={{ background: '#0f172a', border: '1px solid #3b82f6', borderRadius: '8px', width: '200px', padding: '0.75rem', boxShadow: '0 4px 15px rgba(59,130,246,0.1)' }}>
                <div style={{ fontSize: '0.6rem', color: '#3b82f6', fontFamily: 'var(--font-mono)', fontWeight: 'bold' }}>AUTH</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#fff', marginBottom: '8px' }}>User</div>
                <div style={{ fontSize: '0.7rem', color: '#9ca3af', fontFamily: 'var(--font-mono)' }}>id <span style={{ float: 'right' }}>AutoField</span></div>
                <div style={{ fontSize: '0.7rem', color: '#9ca3af', fontFamily: 'var(--font-mono)' }}>username <span style={{ float: 'right' }}>CharField</span></div>
                <div style={{ fontSize: '0.7rem', color: '#9ca3af', fontFamily: 'var(--font-mono)' }}>email <span style={{ float: 'right' }}>EmailField</span></div>
              </div>

              {/* Connecting line */}
              <div style={{ alignSelf: 'center', width: '100px', height: '2px', background: 'linear-gradient(to right, #3b82f6, #8b5cf6)', position: 'relative' }}>
                <div style={{ position: 'absolute', width: '8px', height: '8px', borderRadius: '50%', background: '#fff', top: '-3px', left: '50%', transform: 'translateX(-50%)', boxShadow: '0 0 10px #8b5cf6', animation: 'flow-dot 2s linear infinite' }} />
              </div>

              {/* Node 2 */}
              <div style={{ background: '#0f172a', border: '1px solid #8b5cf6', borderRadius: '8px', width: '200px', padding: '0.75rem', boxShadow: '0 4px 15px rgba(139,92,246,0.1)' }}>
                <div style={{ fontSize: '0.6rem', color: '#8b5cf6', fontFamily: 'var(--font-mono)', fontWeight: 'bold' }}>BLOG</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#fff', marginBottom: '8px' }}>Post</div>
                <div style={{ fontSize: '0.7rem', color: '#9ca3af', fontFamily: 'var(--font-mono)' }}>id <span style={{ float: 'right' }}>AutoField</span></div>
                <div style={{ fontSize: '0.7rem', color: '#c084fc', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>author_id <span style={{ float: 'right', color: '#9ca3af', fontWeight: 'normal' }}>ForeignKey</span></div>
                <div style={{ fontSize: '0.7rem', color: '#9ca3af', fontFamily: 'var(--font-mono)' }}>title <span style={{ float: 'right' }}>CharField</span></div>
              </div>
            </div>

            {/* Label Tag */}
            <div
              style={{
                position: 'absolute',
                bottom: '1.5rem',
                right: '1.5rem',
                background: 'rgba(16, 185, 129, 0.15)',
                border: '1px solid #10b981',
                borderRadius: '6px',
                padding: '0.4rem 0.8rem',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                color: '#10b981',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                fontWeight: 600
              }}
            >
              <Sparkles size={12} />
              <span>After: Visual Diagram</span>
            </div>
          </div>

          {/* TOP LAYER: "Before" Messy Python Code (Clipped) */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              background: '#090d16',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem',
              clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
              zIndex: 3
            }}
          >
            {/* Cluttered Code Mockup */}
            <div style={{ width: '100%', maxWidth: '800px' }}>
              <pre 
                style={{ 
                  fontFamily: 'var(--font-mono)', 
                  fontSize: '0.75rem', 
                  color: '#64748b',
                  lineHeight: 1.5,
                  padding: '1.5rem',
                  background: '#020617',
                  border: '1px dashed rgba(255,255,255,0.05)',
                  borderRadius: '8px',
                  overflow: 'hidden'
                }}
              >
                {`# File: app/models.py (Cluttered text representation)
class User(models.Model):
    username = models.CharField(max_length=150, unique=True, db_index=True)
    email = models.EmailField(blank=True, null=True)
    is_staff = models.BooleanField(default=False)
    date_joined = models.DateTimeField(auto_now_add=True)
    
class Post(models.Model):
    author = models.ForeignKey('auth.User', on_delete=models.CASCADE, related_name='posts')
    title = models.CharField(max_length=255)
    slug = models.SlugField(max_length=255, unique=True)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)`}
              </pre>
            </div>

            {/* Label Tag */}
            <div
              style={{
                position: 'absolute',
                bottom: '1.5rem',
                left: '1.5rem',
                background: 'rgba(239, 68, 68, 0.15)',
                border: '1px solid #ef4444',
                borderRadius: '6px',
                padding: '0.4rem 0.8rem',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                color: '#ef4444',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                fontWeight: 600
              }}
            >
              <Code size={12} />
              <span>Before: Raw Source Code</span>
            </div>
          </div>

          {/* SLIDER BAR HANDLE */}
          <div
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${sliderPosition}%`,
              width: '2px',
              background: 'linear-gradient(to bottom, #3b82f6, #8b5cf6, #06b6d4)',
              cursor: 'ew-resize',
              zIndex: 4,
              boxShadow: '0 0 10px rgba(59, 130, 246, 0.8)'
            }}
          >
            {/* Dragging circle button */}
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: '#111827',
                border: '2px solid #8b5cf6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 10px rgba(0,0,0,0.5), 0 0 12px rgba(139,92,246,0.6)',
                color: '#fff'
              }}
            >
              <ArrowLeftRight size={14} />
            </div>
          </div>
        </div>

      </div>

      <style>{`
        @keyframes flow-dot {
          0% { left: 0%; opacity: 0; }
          15% { opacity: 1; }
          85% { opacity: 1; }
          100% { left: 100%; opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default Showcase;
