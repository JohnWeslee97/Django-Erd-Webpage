import React, { useState, useEffect, useRef } from 'react';
import { Search, Eye, Code, ZoomIn, ZoomOut, Maximize2, Map, Shield, Settings, Info } from 'lucide-react';

const initialModels = [
  {
    id: 'user',
    app: 'auth',
    name: 'User',
    fields: [
      { name: 'id', type: 'AutoField', isPk: true, null: false, index: true },
      { name: 'username', type: 'CharField', isPk: false, null: false, index: true },
      { name: 'email', type: 'EmailField', isPk: false, null: false, index: false },
      { name: 'is_active', type: 'BooleanField', isPk: false, null: false, index: false }
    ],
    x: 125,
    y: 215
  },
  {
    id: 'post',
    app: 'blog',
    name: 'Post',
    fields: [
      { name: 'id', type: 'AutoField', isPk: true, null: false, index: true },
      { name: 'author', type: 'ForeignKey', isFk: true, null: false, index: true },
      { name: 'title', type: 'CharField', isPk: false, null: false, index: false },
      { name: 'status', type: 'IntegerField', isPk: false, null: false, index: true }
    ],
    x: 425,
    y: 215
  },
  {
    id: 'comment',
    app: 'blog',
    name: 'Comment',
    fields: [
      { name: 'id', type: 'AutoField', isPk: true, null: false, index: true },
      { name: 'post', type: 'ForeignKey', isFk: true, null: false, index: true },
      { name: 'text', type: 'TextField', isPk: false, null: false, index: false }
    ],
    x: 725,
    y: 215
  }
];

const mockRelationships = [
  { from: 'user', to: 'post', type: 'One-to-Many', color: '#3b82f6', gradId: 'grad-user-post', colors: ['#3b82f6', '#8b5cf6'] },
  { from: 'post', to: 'comment', type: 'One-to-Many', color: '#8b5cf6', gradId: 'grad-post-comment', colors: ['#8b5cf6', '#8b5cf6'] }
];

const verticalPositions = {
  user: { x: 425, y: 40 },
  post: { x: 425, y: 220 },
  comment: { x: 425, y: 400 }
};

const horizontalPositions = {
  user: { x: 125, y: 215 },
  post: { x: 425, y: 215 },
  comment: { x: 725, y: 215 }
};

export const ProductDemo = () => {
  const [layout, setLayout] = useState('horizontal'); // Default to horizontal
  const [searchQuery, setSearchQuery] = useState('');
  const [showStats, setShowStats] = useState(false);
  const [showMap, setShowMap] = useState(true);
  const [zoom, setZoom] = useState(0.68); // Adjusted default zoom for centered fit
  const [modelsState, setModelsState] = useState(initialModels);
  const [toast, setToast] = useState(null);
  
  // Drag-and-drop state variables
  const [draggedNodeId, setDraggedNodeId] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const canvasRef = useRef(null);


  const handleFitView = () => {
    setZoom(0.68);
    const positions = layout === 'vertical' ? verticalPositions : horizontalPositions;
    setModelsState(prev => prev.map(m => ({
      ...m,
      x: positions[m.id].x,
      y: positions[m.id].y
    })));
    showToast('Canvas bounds refitted to viewport.');
  };

  const handleLayoutChange = (newLayout) => {
    try {
      console.log('handleLayoutChange triggered with:', newLayout);
      setLayout(newLayout);
      const positions = newLayout === 'vertical' ? verticalPositions : horizontalPositions;
      if (!positions) {
        console.error('positions is undefined for layout mode:', newLayout);
        return;
      }
      setModelsState(prev => {
        if (!prev) {
          console.error('prev state of modelsState is undefined');
          return prev;
        }
        const updated = prev.map(m => {
          const pos = positions[m.id];
          if (!pos) {
            console.warn(`position for model ID ${m.id} is missing in layout ${newLayout}`);
            return m;
          }
          return {
            ...m,
            x: pos.x,
            y: pos.y
          };
        });
        console.log('Successfully updated modelsState positions:', updated);
        return updated;
      });
      showToast(`Switched to ${newLayout === 'vertical' ? 'Vertical' : 'Horizontal'} auto layout.`);
    } catch (err) {
      console.error('Error in handleLayoutChange:', err);
    }
  };

  const handleZoomIn = () => {
    setZoom(z => Math.min(1.5, z + 0.05));
  };

  const handleZoomOut = () => {
    setZoom(z => Math.max(0.4, z - 0.05));
  };

  const showToast = (message) => {
    setToast(message);
    const timer = setTimeout(() => {
      setToast(null);
    }, 2800);
    return () => clearTimeout(timer);
  };

  const wrapperWidth = 1050;
  const wrapperHeight = 560;

  const handleMouseDown = (e, modelId) => {
    e.stopPropagation();
    const model = modelsState.find(m => m.id === modelId);
    if (!model || !canvasRef.current) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = e.clientX || (e.touches && e.touches[0].clientX);
    const clientY = e.clientY || (e.touches && e.touches[0].clientY);
    
    const mouseCanvasX = (clientX - (rect.left + rect.width / 2)) / zoom + wrapperWidth / 2;
    const mouseCanvasY = (clientY - (rect.top + rect.height / 2)) / zoom + wrapperHeight / 2;
    
    setDraggedNodeId(modelId);
    setDragOffset({
      x: mouseCanvasX - model.x,
      y: mouseCanvasY - model.y
    });
  };

  const handleMouseMove = (e) => {
    if (!draggedNodeId || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = e.clientX || (e.touches && e.touches[0].clientX);
    const clientY = e.clientY || (e.touches && e.touches[0].clientY);
    
    const mouseCanvasX = (clientX - (rect.left + rect.width / 2)) / zoom + wrapperWidth / 2;
    const mouseCanvasY = (clientY - (rect.top + rect.height / 2)) / zoom + wrapperHeight / 2;
    
    const newX = mouseCanvasX - dragOffset.x;
    const newY = mouseCanvasY - dragOffset.y;
    
    setModelsState(prev => prev.map(m => {
      if (m.id === draggedNodeId) {
        return {
          ...m,
          x: Math.max(0, Math.min(wrapperWidth - 200, newX)),
          y: Math.max(0, Math.min(wrapperHeight - getNodeHeight(m), newY))
        };
      }
      return m;
    }));
  };

  const handleMouseUp = () => {
    setDraggedNodeId(null);
  };

  // Helper to dynamically calculate mock node height for SVG connector alignment
  const getNodeHeight = (model) => {
    // Header is ~42px, each field row is ~22px
    return 42 + model.fields.length * 22;
  };

  return (
    <section className="section section-dark" id="showcase">
      {/* Decorative ambient background */}
      <div className="grid-overlay" />
      <div className="ambient-glow ambient-accent" style={{ opacity: 0.08 }} />

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        
        {/* Title Section */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#fff', fontWeight: 850, fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
            Interactive <span className="gradient-text">Product Studio</span>
          </h2>
          <p style={{ color: 'var(--color-muted)', maxWidth: '650px', margin: '0 auto', fontSize: '1.1rem', fontFamily: 'var(--font-body)' }}>
            Experience the design canvas exactly as it behaves in local development. Drag tables, switch orientations, search models, and trigger HD exports.
          </p>
        </div>

        {/* Studio Window Frame (Matches the user's screenshot UI) */}
        <div
          style={{
            background: '#040712',
            border: '1px solid var(--color-border)',
            borderRadius: '16px',
            display: 'flex',
            flexDirection: 'column',
            height: '420px',
            overflow: 'hidden',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)',
            position: 'relative'
          }}
          className="glow-accent"
        >
          
          {/* 1. Header Bar (Refactored to match screenshot layout) */}
          <div
            style={{
              background: '#0b0f19',
              borderBottom: '1px solid var(--color-border)',
              padding: '0.65rem 1.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              zIndex: 30,
              userSelect: 'none'
            }}
          >
            {/* Left Brand Area */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 8px #10b981' }} />
              <span style={{ fontSize: '0.95rem', fontWeight: 'bold', color: '#fff', letterSpacing: '-0.02em', fontFamily: 'var(--font-display)' }}>django-erd</span>
              <span 
                style={{ 
                  fontSize: '0.6rem', 
                  background: 'rgba(16,185,129,0.1)', 
                  color: '#10b981', 
                  border: '1px solid rgba(16,185,129,0.3)', 
                  padding: '2px 6px', 
                  borderRadius: '4px', 
                  fontFamily: 'var(--font-mono)', 
                  fontWeight: 'bold',
                  marginLeft: '4px'
                }}
              >
                VIEWER
              </span>
            </div>

            {/* Center Controls Segment */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              
              {/* Fit View Button */}
              <button
                onClick={handleFitView}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#9ca3af',
                  cursor: 'pointer',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  fontFamily: 'var(--font-body)',
                  transition: 'color 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}
              >
                fit view
              </button>

              {/* Auto Layout Selector */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ color: '#4b5563', fontSize: '0.8rem', fontWeight: 600, fontFamily: 'var(--font-body)' }}>auto layout</span>
                <div style={{ display: 'inline-flex', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '6px', padding: '2px' }}>
                  <button 
                    type="button"
                    onClick={() => handleLayoutChange('horizontal')} 
                    style={{ 
                      background: layout === 'horizontal' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(255,255,255,0.02)', 
                      border: layout === 'horizontal' ? '1px solid rgba(59, 130, 246, 0.4)' : '1px solid rgba(255,255,255,0.06)', 
                      color: layout === 'horizontal' ? '#60a5fa' : '#9ca3af', 
                      boxShadow: layout === 'horizontal' ? '0 0 10px rgba(59, 130, 246, 0.2)' : 'none',
                      padding: '4px 10px', 
                      borderRadius: '6px', 
                      fontSize: '0.75rem', 
                      fontWeight: 600, 
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      outline: 'none'
                    }}
                    onMouseEnter={(e) => {
                      if (layout !== 'horizontal') {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                        e.currentTarget.style.color = '#fff';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (layout !== 'horizontal') {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                        e.currentTarget.style.color = '#9ca3af';
                      }
                    }}
                  >
                    Horizontal
                  </button>
                  <button 
                    type="button"
                    onClick={() => handleLayoutChange('vertical')} 
                    style={{ 
                      background: layout === 'vertical' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(255,255,255,0.02)', 
                      border: layout === 'vertical' ? '1px solid rgba(59, 130, 246, 0.4)' : '1px solid rgba(255,255,255,0.06)', 
                      color: layout === 'vertical' ? '#60a5fa' : '#9ca3af', 
                      boxShadow: layout === 'vertical' ? '0 0 10px rgba(59, 130, 246, 0.2)' : 'none',
                      padding: '4px 10px', 
                      borderRadius: '6px', 
                      fontSize: '0.75rem', 
                      fontWeight: 600, 
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      outline: 'none'
                    }}
                    onMouseEnter={(e) => {
                      if (layout !== 'vertical') {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                        e.currentTarget.style.color = '#fff';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (layout !== 'vertical') {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                        e.currentTarget.style.color = '#9ca3af';
                      }
                    }}
                  >
                    Vertical
                  </button>
                </div>
              </div>

              {/* Model Search Box */}
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <input 
                  type="text" 
                  value={searchQuery} 
                  onChange={(e) => setSearchQuery(e.target.value)} 
                  placeholder="Search models..." 
                  style={{ 
                    background: 'rgba(255,255,255,0.03)', 
                    border: '1px solid rgba(255,255,255,0.08)', 
                    color: '#fff', 
                    borderRadius: '6px', 
                    padding: '4px 10px 4px 28px', 
                    fontSize: '0.75rem', 
                    outline: 'none', 
                    width: '140px', 
                    transition: 'all 0.2s',
                    fontFamily: 'var(--font-body)'
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.width = '180px';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                  }}
                  onBlur={(e) => {
                    if (!searchQuery) {
                      e.currentTarget.style.width = '140px';
                    }
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                  }}
                />
                <span style={{ position: 'absolute', left: '8px', color: '#6b7280', display: 'flex', alignItems: 'center' }}>
                  <Search size={11} />
                </span>
              </div>

              {/* Stats Panel Trigger */}
              <button 
                onClick={() => setShowStats(!showStats)} 
                style={{ 
                  background: showStats ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.02)', 
                  border: '1px solid rgba(255,255,255,0.08)', 
                  color: '#fff', 
                  padding: '4px 10px', 
                  borderRadius: '6px', 
                  fontSize: '0.75rem', 
                  fontWeight: 600, 
                  cursor: 'pointer', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '4px',
                  transition: 'all 0.2s'
                }}
              >
                <span>📊 stats</span>
              </button>

            </div>

            {/* Right Export Buttons */}
            <div style={{ display: 'flex', gap: '6px' }}>
              <button 
                onClick={() => showToast('[EXPORT] PNG rendering initiated at 2x Retina scale...')} 
                style={{ 
                  background: 'rgba(255,255,255,0.02)', 
                  border: '1px solid rgba(255,255,255,0.08)', 
                  color: '#e5e7eb', 
                  padding: '5px 10px', 
                  borderRadius: '6px', 
                  fontSize: '0.75rem', 
                  fontWeight: 600, 
                  cursor: 'pointer',
                  transition: 'all 0.15s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                  e.currentTarget.style.color = '#fff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                  e.currentTarget.style.color = '#e5e7eb';
                }}
              >
                export PNG
              </button>
              <button 
                onClick={() => showToast('[EXPORT] PDF compiling initiated. Letterbox color matching A4 bounds.')} 
                style={{ 
                  background: 'rgba(255,255,255,0.02)', 
                  border: '1px solid rgba(255,255,255,0.08)', 
                  color: '#e5e7eb', 
                  padding: '5px 10px', 
                  borderRadius: '6px', 
                  fontSize: '0.75rem', 
                  fontWeight: 600, 
                  cursor: 'pointer',
                  transition: 'all 0.15s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                  e.currentTarget.style.color = '#fff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                  e.currentTarget.style.color = '#e5e7eb';
                }}
              >
                export PDF
              </button>
            </div>
          </div>

          {/* 2. Interactive Canvas Container (Full-width, no sidebars) */}
          <div
            ref={canvasRef}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            style={{
              flex: 1,
              position: 'relative',
              background: '#040812',
              overflow: 'hidden',
              cursor: draggedNodeId ? 'grabbing' : 'grab'
            }}
          >
            {/* Canvas Inner Scale Wrapper */}
            <div
              style={{
                width: `${wrapperWidth}px`,
                height: `${wrapperHeight}px`,
                transform: `translate(-50%, -50%) scale(${zoom})`,
                transformOrigin: 'center center',
                transition: draggedNodeId ? 'none' : 'transform 0.15s ease-out',
                position: 'absolute',
                top: '50%',
                left: '50%'
              }}
            >
              
              {/* SVG connection lines overlay */}
              <svg
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  pointerEvents: 'none',
                  zIndex: 5
                }}
              >
                <defs>
                  {mockRelationships.map((rel, idx) => (
                    <linearGradient key={idx} id={rel.gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={rel.colors[0]} stopOpacity="0.85" />
                      <stop offset="100%" stopColor={rel.colors[1]} stopOpacity="0.85" />
                    </linearGradient>
                  ))}
                  <marker
                    id="arrow"
                    viewBox="0 0 10 10"
                    refX="7"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 2 L 8 5 L 0 8 z" fill="rgba(255,255,255,0.4)" />
                  </marker>
                </defs>
                {mockRelationships.map((rel, idx) => {
                  const fromNode = modelsState.find(m => m.id === rel.from);
                  const toNode = modelsState.find(m => m.id === rel.to);
                  
                  if (!fromNode || !toNode) return null;

                  const isSearchMatchFrom = searchQuery ? fromNode.name.toLowerCase().includes(searchQuery.toLowerCase()) : false;
                  const isSearchMatchTo = searchQuery ? toNode.name.toLowerCase().includes(searchQuery.toLowerCase()) : false;
                  const isSearchActive = searchQuery.length > 0;
                  
                  const isHighlighted = isSearchActive ? (isSearchMatchFrom || isSearchMatchTo) : true;
                  const opacity = isSearchActive ? (isHighlighted ? 0.95 : 0.15) : 0.65;

                  let path = '';
                  if (layout === 'vertical') {
                    const startX = fromNode.x + 100;
                    const startY = fromNode.y + getNodeHeight(fromNode);
                    const endX = toNode.x + 100;
                    
                    const isBelow = toNode.y > fromNode.y;
                    const endY = isBelow ? toNode.y - 4 : toNode.y + getNodeHeight(toNode) + 4;
                    
                    const distY = Math.abs(endY - startY);
                    const cpY1 = startY + Math.min(distY / 1.8, 100);
                    const cpY2 = endY - Math.min(distY / 1.8, 100);
                    path = `M ${startX} ${startY} C ${startX} ${cpY1}, ${endX} ${cpY2}, ${endX} ${endY}`;
                  } else {
                    const startX = fromNode.x + 200;
                    const startY = fromNode.y + 40;
                    
                    const isToRight = toNode.x > fromNode.x;
                    const endX = isToRight ? toNode.x - 4 : toNode.x + 200 + 4;
                    const endY = toNode.y + 40;
                    
                    const distX = Math.abs(endX - startX);
                    const cpX1 = startX + Math.min(distX / 1.8, 100);
                    const cpX2 = endX - Math.min(distX / 1.8, 100);
                    path = `M ${startX} ${startY} C ${cpX1} ${startY}, ${cpX2} ${endY}, ${endX} ${endY}`;
                  }

                  return (
                    <path
                      key={idx}
                      d={path}
                      fill="none"
                      stroke={`url(#${rel.gradId})`}
                      strokeWidth={isHighlighted && isSearchActive ? 3.5 : 2.2}
                      markerEnd="url(#arrow)"
                      style={{
                        transition: 'opacity 0.2s, stroke-width 0.2s',
                        opacity
                      }}
                    />
                  );
                })}
              </svg>

              {/* Grid Background pattern */}
              <div 
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: 'radial-gradient(rgba(255,255,255,0.02) 1.2px, transparent 0)',
                  backgroundSize: '28px 28px',
                  pointerEvents: 'none',
                  zIndex: 0
                }}
              />

              {/* Nodes Layer */}
              <div style={{ position: 'relative', width: '100%', height: '100%', zIndex: 10 }}>
                {modelsState.map(model => {
                  const isSelected = searchQuery ? model.name.toLowerCase().includes(searchQuery.toLowerCase()) : false;
                  const isSearchActive = searchQuery.length > 0;
                  const borderGlowColor = model.app === 'auth' ? '#3b82f6' : model.app === 'blog' ? '#8b5cf6' : '#10b981';
                  
                  // Compute node opacity under search focus
                  const opacity = isSearchActive ? (isSelected ? 1 : 0.25) : 1;

                  return (
                    <div
                      key={model.id}
                      onMouseDown={(e) => handleMouseDown(e, model.id)}
                      style={{
                        position: 'absolute',
                        left: `${model.x}px`,
                        top: `${model.y}px`,
                        width: '200px',
                        background: '#0f172a',
                        border: `1px solid ${isSelected ? borderGlowColor : 'rgba(255,255,255,0.07)'}`,
                        borderRadius: '8px',
                        cursor: draggedNodeId === model.id ? 'grabbing' : 'grab',
                        boxShadow: isSelected 
                          ? `0 0 15px ${borderGlowColor}50, 0 10px 20px rgba(0,0,0,0.6)` 
                          : '0 4px 12px rgba(0,0,0,0.4)',
                        transition: draggedNodeId === model.id ? 'border-color 0.2s, box-shadow 0.2s, opacity 0.2s' : 'left 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), top 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), border-color 0.2s, box-shadow 0.2s, opacity 0.2s',
                        userSelect: 'none',
                        opacity
                      }}
                    >
                      {/* 1. Header connection handle (Unclipped PK/FK connector dots) */}
                      {layout === 'vertical' ? (
                        <>
                          <div style={{ position: 'absolute', top: '-4px', left: '50%', transform: 'translateX(-50%)', width: '8px', height: '8px', background: '#040812', border: `2px solid ${borderGlowColor}`, borderRadius: '50%', zIndex: 12 }} />
                          <div style={{ position: 'absolute', bottom: '-4px', left: '50%', transform: 'translateX(-50%)', width: '8px', height: '8px', background: '#040812', border: `2px solid ${borderGlowColor}`, borderRadius: '50%', zIndex: 12 }} />
                        </>
                      ) : (
                        <>
                          <div style={{ position: 'absolute', left: '-4px', top: '40px', transform: 'translateY(-50%)', width: '8px', height: '8px', background: '#040812', border: `2px solid ${borderGlowColor}`, borderRadius: '50%', zIndex: 12 }} />
                          <div style={{ position: 'absolute', right: '-4px', top: '40px', transform: 'translateY(-50%)', width: '8px', height: '8px', background: '#040812', border: `2px solid ${borderGlowColor}`, borderRadius: '50%', zIndex: 12 }} />
                        </>
                      )}

                      {/* Model Card Header */}
                      <div 
                        style={{ 
                          padding: '0.4rem 0.65rem', 
                          borderBottom: '1px solid rgba(255,255,255,0.06)',
                          background: model.app === 'auth' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(139, 92, 246, 0.15)',
                          borderTopLeftRadius: '7px',
                          borderTopRightRadius: '7px'
                        }}
                      >
                        <div style={{ fontSize: '0.58rem', color: borderGlowColor, fontFamily: 'var(--font-mono)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          {model.app}
                        </div>
                        <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#fff' }}>
                          {model.name}
                        </div>
                      </div>

                      {/* Fields List */}
                      <div style={{ padding: '0.15rem 0' }}>
                        {model.fields.map((field, fIdx) => (
                          <div
                            key={fIdx}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              padding: '0.22rem 0.65rem',
                              fontSize: '0.7rem',
                              fontFamily: 'var(--font-mono)',
                              color: field.isPk ? '#fef08a' : field.isFk ? '#c084fc' : '#e5e7eb'
                            }}
                          >
                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <span>{field.name}</span>
                              {field.index && <span style={{ fontSize: '0.5rem', color: '#38bdf8', background: 'rgba(56,189,248,0.1)', padding: '0px 2px', borderRadius: '2px' }}>IDX</span>}
                              {field.null && <span style={{ fontSize: '0.5rem', color: '#fb7185', background: 'rgba(251,113,133,0.1)', padding: '0px 2px', borderRadius: '2px' }}>NULL</span>}
                            </span>
                            <span style={{ opacity: 0.45, fontSize: '0.65rem' }}>{field.type}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

            {/* 3. Floating Stats modal/panel (Renders when Stats clicked) */}
            {showStats && (
              <div
                style={{
                  position: 'absolute',
                  top: '1.25rem',
                  left: '1.25rem',
                  width: '280px',
                  background: 'rgba(11, 15, 25, 0.85)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '12px',
                  padding: '1.25rem',
                  backdropFilter: 'blur(16px)',
                  zIndex: 40,
                  boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                  color: '#fff',
                  animation: 'fadeIn 0.2s ease-out'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-accent)' }}>Interactive Stats</h4>
                  <button 
                    onClick={() => setShowStats(false)} 
                    style={{ background: 'transparent', border: 'none', color: 'var(--color-muted)', cursor: 'pointer', fontSize: '0.8rem' }}
                  >
                    ✕
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.8rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '4px' }}>
                    <span style={{ color: 'var(--color-muted)' }}>Total Models:</span>
                    <span style={{ fontWeight: 'bold' }}>3</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '4px' }}>
                    <span style={{ color: 'var(--color-muted)' }}>Unique Apps:</span>
                    <span style={{ fontWeight: 'bold' }}>2</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '4px' }}>
                    <span style={{ color: 'var(--color-muted)' }}>Relationships:</span>
                    <span style={{ fontWeight: 'bold' }}>2</span>
                  </div>

                  <div style={{ marginTop: '0.5rem' }}>
                    <span style={{ fontSize: '0.7rem', color: '#6b7280', textTransform: 'uppercase', fontWeight: 'bold' }}>Django Field Breakdown:</span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', marginTop: '6px', maxHeight: '120px', overflowY: 'auto', paddingRight: '4px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
                        <span>AutoField</span>
                        <span>3</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
                        <span>CharField</span>
                        <span>2</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
                        <span>ForeignKey</span>
                        <span>2</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
                        <span>TextField</span>
                        <span>1</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
                        <span>EmailField</span>
                        <span>1</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 4. Floating Zoom controls (Bottom Left) */}
            <div
              style={{
                position: 'absolute',
                bottom: '1.25rem',
                left: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                background: '#0b0f19',
                border: '1px solid var(--color-border)',
                borderRadius: '8px',
                padding: '4px',
                zIndex: 40,
                boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
                userSelect: 'none'
              }}
            >
              <button 
                onClick={handleZoomOut} 
                style={{ background: 'transparent', border: 'none', color: '#9ca3af', width: '28px', height: '28px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}
              >
                <ZoomOut size={13} />
              </button>
              <span style={{ fontSize: '0.75rem', color: '#fff', padding: '0 8px', fontFamily: 'var(--font-mono)', minWidth: '46px', textAlign: 'center' }}>
                {Math.round(zoom * 100)}%
              </span>
              <button 
                onClick={handleZoomIn} 
                style={{ background: 'transparent', border: 'none', color: '#9ca3af', width: '28px', height: '28px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}
              >
                <ZoomIn size={13} />
              </button>
            </div>

            {/* 5. Floating MiniMap (Bottom Right) */}
            {showMap && (
              <div
                style={{
                  position: 'absolute',
                  bottom: '1.25rem',
                  right: '1.25rem',
                  width: '200px',
                  height: '110px',
                  background: 'rgba(11, 15, 25, 0.9)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  zIndex: 40,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                {/* Minimap content wrapper */}
                <div style={{ flex: 1, position: 'relative', background: '#040813', overflow: 'hidden' }}>
                  {modelsState.map(m => (
                    <div
                      key={m.id}
                      style={{
                        position: 'absolute',
                        left: `${m.x * 0.15}px`,
                        top: `${m.y * 0.15}px`,
                        width: '30px',
                        height: '18px',
                        borderRadius: '2px',
                        background: m.app === 'auth' ? '#3b82f630' : m.app === 'blog' ? '#8b5cf630' : '#10b98130',
                        border: `1px solid ${m.app === 'auth' ? '#3b82f680' : m.app === 'blog' ? '#8b5cf680' : '#10b98180'}`,
                        transition: 'left 0.4s ease-out, top 0.4s ease-out'
                      }}
                    />
                  ))}
                  {/* Viewport frame rectangle */}
                  <div
                    style={{
                      position: 'absolute',
                      left: '50%',
                      top: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '135px',
                      height: '75px',
                      border: '1px dashed rgba(255,255,255,0.25)',
                      pointerEvents: 'none'
                    }}
                  />
                </div>
              </div>
            )}

            {/* Toggle Map Button */}
            <button
              onClick={() => setShowMap(!showMap)}
              style={{
                position: 'absolute',
                bottom: showMap ? '8.5rem' : '1.25rem',
                right: '1.25rem',
                background: '#0b0f19',
                border: '1px solid var(--color-border)',
                color: '#fff',
                padding: '6px 12px',
                borderRadius: '8px',
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer',
                zIndex: 40,
                boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                transition: 'bottom 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
            >
              <span>🗺️ {showMap ? 'Hide Map' : 'Show Map'}</span>
            </button>

            {/* Float notification toast */}
            {toast && (
              <div
                style={{
                  position: 'absolute',
                  top: '1.25rem',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'rgba(16, 185, 129, 0.95)',
                  color: '#fff',
                  border: '1px solid #10b981',
                  borderRadius: '8px',
                  padding: '0.6rem 1.2rem',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  fontFamily: 'var(--font-body)',
                  zIndex: 100,
                  boxShadow: '0 8px 24px rgba(16, 185, 129, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  animation: 'toastIn 0.3s cubic-bezier(0.18, 0.89, 0.32, 1.28) forwards'
                }}
              >
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#fff', animation: 'ping 1.5s infinite' }} />
                <span>{toast}</span>
              </div>
            )}

          </div>

        </div>

      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes toastIn {
          from { opacity: 0; transform: translate(-50%, -15px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }
        @keyframes ping {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.6); opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default ProductDemo;
