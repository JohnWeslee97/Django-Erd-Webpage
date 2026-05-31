import React, { useState } from 'react';
import { Terminal, Copy, Check, TerminalSquare } from 'lucide-react';

export const Installation = () => {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const commands = [
    'pip install django-erd-studio',
    '# Add to settings.py INSTALLED_APPS:\n# INSTALLED_APPS = [\n#     ...\n#     \'django_erd_studio\',\n# ]',
    'python manage.py erd_studio'
  ];

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => {
      setCopiedIndex(null);
    }, 2000);
  };

  return (
    <section className="section section-dark" id="installation" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div className="grid-overlay" />
      <div className="ambient-glow ambient-secondary" style={{ bottom: '-10%', right: '10%' }} />

      <div className="container" style={{ position: 'relative', zIndex: 5, maxWidth: '800px' }}>
        
        {/* Header Title */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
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
            <TerminalSquare size={12} />
            <span>Developer Setup</span>
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff', marginBottom: '1rem', fontFamily: 'var(--font-display)' }}>
            Start Introspecting in <span className="gradient-text">Seconds</span>
          </h2>
          <p style={{ color: 'var(--color-muted)', fontSize: '1.1rem', fontFamily: 'var(--font-body)' }}>
            Install the package, register it as a Django management command, and launch.
          </p>
        </div>

        {/* Terminal Shell Window */}
        <div className="terminal-shell glow-secondary">
          {/* Header */}
          <div className="terminal-header">
            <div className="terminal-buttons">
              <div className="terminal-dot dot-red" />
              <div className="terminal-dot dot-yellow" />
              <div className="terminal-dot dot-green" />
            </div>
            <div className="terminal-title">bash — install_erd_studio</div>
            <div style={{ width: '42px' }} />
          </div>

          {/* Body */}
          <div className="terminal-body" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            
            {/* Step 1: Install Package */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', marginBottom: '6px' }}>
                <span># 1. Install django-erd-studio package in active environment</span>
              </div>
              <div className="terminal-line">
                <span className="terminal-prompt"><span className="terminal-cmd">{commands[0]}</span></span>
                <button 
                  onClick={() => handleCopy(commands[0], 0)} 
                  className="terminal-copy-btn"
                >
                  {copiedIndex === 0 ? <Check size={12} style={{ color: '#10b981' }} /> : <Copy size={12} />}
                  <span>{copiedIndex === 0 ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* Step 2: Register in settings.py */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', marginBottom: '6px' }}>
                <span># 2. Register the app inside settings.py INSTALLED_APPS</span>
              </div>
              <div 
                style={{ 
                  background: 'rgba(255,255,255,0.02)', 
                  border: '1px solid rgba(255,255,255,0.05)',
                  padding: '0.75rem 1rem',
                  borderRadius: '6px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  color: '#a1a1aa',
                  whiteSpace: 'pre-line',
                  position: 'relative'
                }}
              >
                {commands[1]}
                <button 
                  onClick={() => handleCopy('\'django_erd_studio\',', 3)} 
                  className="terminal-copy-btn"
                  style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)' }}
                >
                  {copiedIndex === 3 ? <Check size={12} style={{ color: '#10b981' }} /> : <Copy size={12} />}
                  <span>{copiedIndex === 3 ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* Step 3: Run management command */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', marginBottom: '6px' }}>
                <span># 3. Start the workbench command</span>
              </div>
              <div className="terminal-line">
                <span className="terminal-prompt"><span className="terminal-cmd">{commands[2]}</span></span>
                <button 
                  onClick={() => handleCopy(commands[2], 2)} 
                  className="terminal-copy-btn"
                >
                  {copiedIndex === 2 ? <Check size={12} style={{ color: '#10b981' }} /> : <Copy size={12} />}
                  <span>{copiedIndex === 2 ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* Simulated Server Boot Output */}
            <div 
              style={{ 
                borderTop: '1px solid rgba(255,255,255,0.05)', 
                paddingTop: '1rem',
                fontSize: '0.8rem',
                color: '#64748b',
                fontFamily: 'var(--font-mono)',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px'
              }}
            >
              <div>Downloading django_erd_studio-1.0.4-py3-none-any.whl (390 kB)</div>
              <div>Successfully installed django-erd-studio-1.0.4</div>
              <div style={{ color: '#94a3b8', marginTop: '0.5rem' }}>$ python manage.py erd_studio</div>
              <div style={{ color: '#3b82f6' }}>Performing system checks...</div>
              <div style={{ color: '#10b981' }}>System check identified no issues (0 silenced).</div>
              <div style={{ color: '#38bdf8' }}>Starting Django ERD Studio Workbench backend...</div>
              <div style={{ color: '#f59e0b' }}>* Flask server active at http://127.0.0.1:8765 (Press CTRL+C to quit)</div>
              <div style={{ color: '#10b981' }}>* Opening web interface in your default browser...</div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Installation;
