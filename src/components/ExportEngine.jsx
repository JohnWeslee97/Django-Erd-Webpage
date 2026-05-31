import React, { useState, useEffect } from 'react';
import { Settings, FileDown, Eye, Check, AlertTriangle, ShieldCheck, Terminal } from 'lucide-react';

export const ExportEngine = () => {
  const [format, setFormat] = useState('pdf'); // pdf | png
  const [resolution, setResolution] = useState('2x'); // 1x | 2x
  const [orientation, setOrientation] = useState('landscape'); // landscape | portrait
  const [optimizer, setOptimizer] = useState(true);
  const [isExporting, setIsExporting] = useState(false);
  const [logs, setLogs] = useState([]);
  const [logProgress, setLogProgress] = useState(0);

  // Dynamic calculations based on settings
  const fileSize = optimizer ? (resolution === '2x' ? '385 KB' : '210 KB') : (resolution === '2x' ? '11.4 MB' : '5.8 MB');
  const speed = optimizer ? '180ms' : '4,200ms';
  const clarity = resolution === '2x' ? 'Retina-Grade Vector (Perfect)' : 'Standard Raster (Slightly Pixelated)';
  const borderStatus = 'Zero Border (#111827 Dark Fill)';

  const simulateExport = () => {
    if (isExporting) return;
    setIsExporting(true);
    setLogs([]);
    setLogProgress(0);

    const timestamp = new Date().toLocaleTimeString();
    const steps = [
      { text: `[${timestamp}] [INFO] Launching HD Export Engine...`, delay: 0 },
      { text: `[${timestamp}] [INFO] Capturing React Flow viewport at transform scale(1)...`, delay: 300 },
      { text: `[${timestamp}] [INFO] Resolution scale set to ${resolution === '2x' ? '2.0x (Retina-Grade)' : '1.0x (Web Standard)'}.`, delay: 600 },
      { text: `[${timestamp}] [INFO] Checking canvas bounds. Orientation auto-matched: ${orientation.toUpperCase()}.`, delay: 900 }
    ];

    if (optimizer) {
      steps.push({ text: `[${timestamp}] [INFO] Optimizer Active: bypassing stylesheet font scans (skipFonts: true).`, delay: 1200 });
      steps.push({ text: `[${timestamp}] [INFO] Optimizer Active: applying high-efficiency JPEG compression (0.95 quality).`, delay: 1500 });
    } else {
      steps.push({ text: `[${timestamp}] [WARNING] Optimizer Disabled: scanning all CSS files for local web fonts (blocks UI)...`, delay: 1200 });
      steps.push({ text: `[${timestamp}] [WARNING] Embedding large uncompressed bitmap buffers...`, delay: 2000 });
    }

    if (format === 'pdf') {
      steps.push({ text: `[${timestamp}] [INFO] Applying standard A4 margins & letterbox fill color (#111827).`, delay: optimizer ? 1800 : 2500 });
      steps.push({ text: `[${timestamp}] [INFO] Setting PDF catalog attributes: setDisplayMode('fullpage') for auto-fit on open.`, delay: optimizer ? 2100 : 3000 });
    }

    steps.push({ 
      text: `[${timestamp}] [SUCCESS] Export complete! Format: ${format.toUpperCase()} | Size: ${fileSize} | Time: ${speed}`, 
      delay: optimizer ? 2400 : 3600,
      isSuccess: true 
    });

    steps.forEach((step, idx) => {
      setTimeout(() => {
        setLogs(prev => [...prev, step.text]);
        setLogProgress(((idx + 1) / steps.length) * 100);
        if (idx === steps.length - 1) {
          setIsExporting(false);
        }
      }, step.delay);
    });
  };

  // Run automatically on first load
  useEffect(() => {
    simulateExport();
  }, []);

  return (
    <section className="section" id="export-engine" style={{ backgroundColor: 'var(--color-surface)' }}>
      <div className="grid-overlay" />
      <div className="ambient-glow ambient-primary" style={{ bottom: '-10%', left: '20%' }} />

      <div className="container" style={{ position: 'relative', zIndex: 5 }}>
        
        {/* Header Title */}
        <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 4rem auto' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff', marginBottom: '1.25rem', fontFamily: 'var(--font-display)' }}>
            Professional HD <span className="gradient-text">Export Engine</span>
          </h2>
          <p style={{ color: 'var(--color-muted)', fontSize: '1.1rem', fontFamily: 'var(--font-body)' }}>
            Configure and preview the high-performance diagram exporter. Django ERD Studio builds standard A4 vector-sharp documents with dynamic aspect ratio matching and 95% size compression.
          </p>
        </div>

        {/* Split Configurator Widget */}
        <div className="grid-2" style={{ gap: '3rem', alignItems: 'stretch' }}>
          
          {/* Left Panel: Exporter Settings */}
          <div 
            className="glass-card" 
            style={{
              padding: '2.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
              height: '100%',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div 
                style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '6px', 
                  background: 'rgba(6, 182, 212, 0.1)', 
                  border: '1px solid rgba(6, 182, 212, 0.2)', 
                  color: '#06b6d4', 
                  padding: '0.35rem 0.7rem', 
                  borderRadius: '6px', 
                  fontSize: '0.75rem', 
                  fontFamily: 'var(--font-mono)',
                  marginBottom: '1rem',
                  fontWeight: 600
                }}
              >
                <Settings size={12} />
                <span>Export Configuration</span>
              </div>
              <h3 style={{ fontSize: '1.5rem', color: '#fff', fontWeight: 700, fontFamily: 'var(--font-display)', marginBottom: '0.75rem' }}>
                Layout & HD Options
              </h3>
            </div>

            {/* Controls */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              
              {/* 1. Format Select */}
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--color-muted)', marginBottom: '0.5rem', fontFamily: 'var(--font-mono)' }}>EXPORT FORMAT</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => setFormat('pdf')}
                    style={{
                      flex: 1,
                      padding: '0.6rem',
                      background: format === 'pdf' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(255,255,255,0.02)',
                      border: `1px solid ${format === 'pdf' ? 'var(--color-primary)' : 'var(--color-border)'}`,
                      borderRadius: '6px',
                      color: format === 'pdf' ? '#fff' : 'var(--color-muted)',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      transition: 'all 0.2s'
                    }}
                  >
                    Standard PDF (.pdf)
                  </button>
                  <button
                    onClick={() => setFormat('png')}
                    style={{
                      flex: 1,
                      padding: '0.6rem',
                      background: format === 'png' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(255,255,255,0.02)',
                      border: `1px solid ${format === 'png' ? 'var(--color-primary)' : 'var(--color-border)'}`,
                      borderRadius: '6px',
                      color: format === 'png' ? '#fff' : 'var(--color-muted)',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      transition: 'all 0.2s'
                    }}
                  >
                    High-Res PNG (.png)
                  </button>
                </div>
              </div>

              {/* 2. Resolution Select */}
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--color-muted)', marginBottom: '0.5rem', fontFamily: 'var(--font-mono)' }}>RESOLUTION DENSITY</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => setResolution('1x')}
                    style={{
                      flex: 1,
                      padding: '0.6rem',
                      background: resolution === '1x' ? 'rgba(139, 92, 246, 0.15)' : 'rgba(255,255,255,0.02)',
                      border: `1px solid ${resolution === '1x' ? 'var(--color-secondary)' : 'var(--color-border)'}`,
                      borderRadius: '6px',
                      color: resolution === '1x' ? '#fff' : 'var(--color-muted)',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      transition: 'all 0.2s'
                    }}
                  >
                    1.0x Web Scale
                  </button>
                  <button
                    onClick={() => setResolution('2x')}
                    style={{
                      flex: 1,
                      padding: '0.6rem',
                      background: resolution === '2x' ? 'rgba(139, 92, 246, 0.15)' : 'rgba(255,255,255,0.02)',
                      border: `1px solid ${resolution === '2x' ? 'var(--color-secondary)' : 'var(--color-border)'}`,
                      borderRadius: '6px',
                      color: resolution === '2x' ? '#fff' : 'var(--color-muted)',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      position: 'relative',
                      transition: 'all 0.2s'
                    }}
                  >
                    2.0x Retina scale
                    <span style={{ position: 'absolute', top: '-8px', right: '4px', fontSize: '0.55rem', background: '#10b981', color: '#fff', padding: '1px 4px', borderRadius: '3px', fontWeight: 'bold' }}>HQ</span>
                  </button>
                </div>
              </div>

              {/* 3. Orientation Select */}
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--color-muted)', marginBottom: '0.5rem', fontFamily: 'var(--font-mono)' }}>A4 ORIENTATION</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => setOrientation('landscape')}
                    style={{
                      flex: 1,
                      padding: '0.6rem',
                      background: orientation === 'landscape' ? 'rgba(6, 182, 212, 0.15)' : 'rgba(255,255,255,0.02)',
                      border: `1px solid ${orientation === 'landscape' ? 'var(--color-accent)' : 'var(--color-border)'}`,
                      borderRadius: '6px',
                      color: orientation === 'landscape' ? '#fff' : 'var(--color-muted)',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      transition: 'all 0.2s'
                    }}
                  >
                    Landscape
                  </button>
                  <button
                    onClick={() => setOrientation('portrait')}
                    style={{
                      flex: 1,
                      padding: '0.6rem',
                      background: orientation === 'portrait' ? 'rgba(6, 182, 212, 0.15)' : 'rgba(255,255,255,0.02)',
                      border: `1px solid ${orientation === 'portrait' ? 'var(--color-accent)' : 'var(--color-border)'}`,
                      borderRadius: '6px',
                      color: orientation === 'portrait' ? '#fff' : 'var(--color-muted)',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      transition: 'all 0.2s'
                    }}
                  >
                    Portrait
                  </button>
                </div>
              </div>

              {/* 4. 95% Size Optimizer Switch */}
              <div 
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.85rem 1rem',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#fff' }}>95% File Size Optimizer</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--color-muted)' }}>Skip font scans & apply JPEG compression</div>
                </div>
                <button
                  onClick={() => setOptimizer(!optimizer)}
                  style={{
                    width: '46px',
                    height: '24px',
                    borderRadius: '12px',
                    background: optimizer ? 'var(--color-success)' : '#374151',
                    border: 'none',
                    position: 'relative',
                    cursor: 'pointer',
                    transition: 'background 0.2s'
                  }}
                >
                  <div 
                    style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      background: '#fff',
                      position: 'absolute',
                      top: '3px',
                      left: optimizer ? '25px' : '3px',
                      transition: 'left 0.2s'
                    }}
                  />
                </button>
              </div>

            </div>

            {/* Metrics HUD Panel */}
            <div 
              style={{
                background: '#040812',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '8px',
                padding: '1rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                marginTop: '1rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
                <span style={{ color: 'var(--color-muted)' }}>Estimated Size:</span>
                <span style={{ color: optimizer ? '#10b981' : '#ef4444', fontWeight: 'bold' }}>{fileSize}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
                <span style={{ color: 'var(--color-muted)' }}>Render Duration:</span>
                <span style={{ color: optimizer ? '#10b981' : '#f59e0b' }}>{speed}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
                <span style={{ color: 'var(--color-muted)' }}>Connector Line Clarity:</span>
                <span style={{ color: '#fff' }}>{clarity}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
                <span style={{ color: 'var(--color-muted)' }}>Page Margins Fill:</span>
                <span style={{ color: '#fff' }}>{borderStatus}</span>
              </div>
            </div>

            {/* Action Trigger Button */}
            <button
              onClick={simulateExport}
              disabled={isExporting}
              className="btn btn-primary"
              style={{
                width: '100%',
                padding: '0.85rem',
                justifyContent: 'center',
                marginTop: '1rem'
              }}
            >
              <FileDown size={16} />
              <span>{isExporting ? 'Generating HQ Export...' : 'Simulate HD Export'}</span>
            </button>

          </div>

          {/* Right Panel: Simulated Live A4 Page Preview & Logs */}
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '1rem' }}>
            
            {/* Live Visual Page Box */}
            <div 
              style={{ 
                flex: 1, 
                background: '#040813', 
                border: '1px solid var(--color-border)', 
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '2.5rem',
                position: 'relative',
                minHeight: '340px',
                overflow: 'hidden'
              }}
            >
              {/* Dimension Tag */}
              <div style={{ position: 'absolute', top: '10px', left: '10px', fontSize: '0.65rem', color: 'var(--color-muted)', fontFamily: 'var(--font-mono)', background: 'rgba(255,255,255,0.03)', padding: '2px 6px', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.05)' }}>
                {orientation === 'landscape' ? 'A4 Document Bounds (Landscape)' : 'A4 Document Bounds (Portrait)'}
              </div>

              {/* Simulated Sheet Frame */}
              <div
                style={{
                  width: orientation === 'landscape' ? '100%' : '210px',
                  height: orientation === 'landscape' ? '200px' : '260px',
                  background: '#111827', // standard dark-theme A4 color matches newreadme
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.6)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '1rem',
                  position: 'relative'
                }}
              >
                {/* SVG Mockup inside Sheet */}
                <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.5rem', transform: 'scale(0.85)', transformOrigin: 'center' }}>
                  
                  {/* Row */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1.5rem' }}>
                    
                    {/* Node 1 */}
                    <div style={{ background: '#1f2937', border: '1px solid #3b82f6', borderRadius: '4px', width: '80px', padding: '6px' }}>
                      <div style={{ fontSize: '0.35rem', color: '#3b82f6', fontFamily: 'var(--font-mono)', fontWeight: 'bold' }}>AUTH</div>
                      <div style={{ fontSize: '0.45rem', fontWeight: 'bold', color: '#fff', margin: '2px 0' }}>User</div>
                      <div style={{ height: '2px', background: 'rgba(255,255,255,0.05)', margin: '2px 0' }} />
                      <div style={{ fontSize: '0.3rem', color: '#9ca3af', fontFamily: 'var(--font-mono)' }}>id</div>
                      <div style={{ fontSize: '0.3rem', color: '#9ca3af', fontFamily: 'var(--font-mono)' }}>username</div>
                    </div>

                    {/* Vector line */}
                    <div style={{ flex: 1, height: '1.5px', background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)', position: 'relative' }}>
                      <div style={{ position: 'absolute', width: '3px', height: '3px', borderRadius: '50%', background: '#fff', top: '-1px', left: '50%' }} />
                    </div>

                    {/* Node 2 */}
                    <div style={{ background: '#1f2937', border: '1px solid #8b5cf6', borderRadius: '4px', width: '80px', padding: '6px' }}>
                      <div style={{ fontSize: '0.35rem', color: '#8b5cf6', fontFamily: 'var(--font-mono)', fontWeight: 'bold' }}>BLOG</div>
                      <div style={{ fontSize: '0.45rem', fontWeight: 'bold', color: '#fff', margin: '2px 0' }}>Post</div>
                      <div style={{ height: '2px', background: 'rgba(255,255,255,0.05)', margin: '2px 0' }} />
                      <div style={{ fontSize: '0.3rem', color: '#c084fc', fontFamily: 'var(--font-mono)' }}>author_id</div>
                      <div style={{ fontSize: '0.3rem', color: '#9ca3af', fontFamily: 'var(--font-mono)' }}>title</div>
                    </div>

                  </div>

                </div>

                {/* Aspect ratio letterbox indicators */}
                <div style={{ position: 'absolute', bottom: '6px', right: '6px', fontSize: '0.5rem', color: 'rgba(255,255,255,0.25)', fontFamily: 'var(--font-mono)' }}>
                  A4 Output Viewport
                </div>
              </div>

              {/* Watermark grid border for representation */}
              <div style={{ position: 'absolute', inset: '1.5rem', border: '1px dashed rgba(255,255,255,0.03)', pointerEvents: 'none' }} />
            </div>

            {/* Exporter Terminal Logs Console */}
            <div 
              style={{
                background: '#020617',
                border: '1px solid var(--color-border)',
                borderRadius: '8px',
                display: 'flex',
                flexDirection: 'column',
                height: '180px',
                overflow: 'hidden'
              }}
            >
              {/* Header */}
              <div style={{ background: '#0f172a', borderBottom: '1px solid rgba(255,255,255,0.05)', padding: '0.4rem 0.8rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Terminal size={12} style={{ color: 'var(--color-muted)' }} />
                <span style={{ fontSize: '0.7rem', color: 'var(--color-muted)', fontFamily: 'var(--font-mono)' }}>export_engine_logs.log</span>
                
                {/* Progress bar inside console header */}
                <div style={{ flex: 1, height: '2px', background: 'rgba(255,255,255,0.05)', marginLeft: '12px', borderRadius: '1px', overflow: 'hidden', position: 'relative' }}>
                  <div style={{ width: `${logProgress}%`, height: '100%', background: '#10b981', transition: 'width 0.2s' }} />
                </div>
              </div>

              {/* Log output */}
              <div 
                style={{ 
                  flex: 1, 
                  padding: '0.75rem 1rem', 
                  overflowY: 'auto', 
                  fontFamily: 'var(--font-mono)', 
                  fontSize: '0.7rem', 
                  color: '#e5e7eb',
                  lineHeight: 1.5,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px'
                }}
              >
                {logs.length === 0 ? (
                  <span style={{ color: 'var(--color-muted)', fontStyle: 'italic' }}>Console idle. Click "Simulate HD Export" to view log traces.</span>
                ) : (
                  logs.map((log, idx) => {
                    const isSuccess = log.includes('[SUCCESS]');
                    const isWarning = log.includes('[WARNING]');
                    let color = '#94a3b8';
                    if (isSuccess) color = '#10b981';
                    else if (isWarning) color = '#fb923c';
                    else if (log.includes('[INFO]')) color = '#38bdf8';

                    return (
                      <div key={idx} style={{ color }}>
                        {log}
                      </div>
                    );
                  })
                )}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ExportEngine;
