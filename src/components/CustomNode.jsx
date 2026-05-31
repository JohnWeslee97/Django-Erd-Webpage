import React from 'react';
import { Handle, Position } from '@xyflow/react';
import { Key, Link, Type, Hash, Calendar, ToggleLeft, Settings, Shield } from 'lucide-react';

// Help helper to get icon based on field type
const getFieldIcon = (type) => {
  const t = type.toLowerCase();
  if (t.includes('foreignkey') || t.includes('onetoone') || t.includes('manytomany') || t.includes('fk') || t.includes('m2m')) {
    return <Link size={11} className="text-purple-400" style={{ color: '#8b5cf6' }} />;
  }
  if (t.includes('auto') || t.includes('primary') || t.includes('pk')) {
    return <Key size={11} className="text-yellow-400" style={{ color: '#eab308' }} />;
  }
  if (t.includes('char') || t.includes('text') || t.includes('slug')) {
    return <Type size={11} className="text-blue-400" style={{ color: '#3b82f6' }} />;
  }
  if (t.includes('int') || t.includes('decimal') || t.includes('float') || t.includes('number')) {
    return <Hash size={11} className="text-emerald-400" style={{ color: '#10b981' }} />;
  }
  if (t.includes('date') || t.includes('time')) {
    return <Calendar size={11} className="text-rose-400" style={{ color: '#f43f5e' }} />;
  }
  if (t.includes('bool')) {
    return <ToggleLeft size={11} className="text-cyan-400" style={{ color: '#06b6d4' }} />;
  }
  return <Settings size={11} className="text-gray-400" style={{ color: '#9ca3af' }} />;
};

// Help helper to get header color based on Django app name
const getAppGradient = (appName) => {
  const app = appName.toLowerCase();
  switch (app) {
    case 'auth':
      return 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)'; // blue
    case 'blog':
      return 'linear-gradient(135deg, #6d28d9 0%, #8b5cf6 100%)'; // purple
    case 'billing':
      return 'linear-gradient(135deg, #065f46 0%, #10b981 100%)'; // green
    case 'profiles':
      return 'linear-gradient(135deg, #0e7490 0%, #06b6d4 100%)'; // cyan
    case 'draft':
      return 'linear-gradient(135deg, #b45309 0%, #d97706 100%)'; // orange/draft
    default:
      // Simple hash function for random unique gradient based on string
      let hash = 0;
      for (let i = 0; i < app.length; i++) {
        hash = app.charCodeAt(i) + ((hash << 5) - hash);
      }
      const hue = Math.abs(hash % 360);
      return `linear-gradient(135deg, hsl(${hue}, 70%, 30%) 0%, hsl(${hue}, 70%, 50%) 100%)`;
  }
};

export const DjangoModelNode = ({ data, selected }) => {
  const appName = data.app || 'django_app';
  const className = data.label || 'DjangoModel';
  const fields = data.fields || [];

  return (
    <div className={`django-model-node ${selected ? 'selected' : ''}`} style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
      {/* Handles at the center sides of the table node */}
      <Handle 
        type="target" 
        position={Position.Left} 
        id="left-target" 
        style={{ top: '50%', transform: 'translateY(-50%)', borderColor: '#3b82f6' }} 
      />
      <Handle 
        type="source" 
        position={Position.Right} 
        id="right-source" 
        style={{ top: '50%', transform: 'translateY(-50%)', borderColor: '#8b5cf6' }} 
      />

      {/* Node Header */}
      <div 
        className="node-header" 
        style={{ 
          background: getAppGradient(appName),
          boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.2)'
        }}
      >
        <span className="node-app-name" style={{ opacity: 0.8, fontSize: '0.625rem', fontWeight: 600 }}>{appName}</span>
        <span className="node-class-name" style={{ fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
          {appName === 'auth' && <Shield size={12} className="text-white/80" />}
          {className}
        </span>
      </div>

      {/* Node Body / Fields List */}
      <div className="node-fields">
        {fields.map((field, idx) => {
          const isPK = field.isPk;
          const isFK = field.isFk;
          return (
            <div key={idx} className="node-field" style={{ display: 'flex', alignItems: 'center', padding: '0.35rem 0.8rem', justifyContent: 'space-between' }}>
              <div className="field-name-group" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span className="field-icon" style={{ display: 'flex', alignItems: 'center' }}>
                  {getFieldIcon(isPK ? 'pk' : isFK ? 'fk' : field.type)}
                </span>
                <span style={{ 
                  fontWeight: isPK || isFK ? '600' : 'normal',
                  color: isPK ? '#fef08a' : isFK ? '#c084fc' : '#f9fafb'
                }}>
                  {field.name}
                </span>
              </div>
              <span className="field-type" style={{ color: '#9ca3af', fontSize: '0.65rem' }}>{field.type}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DjangoModelNode;
