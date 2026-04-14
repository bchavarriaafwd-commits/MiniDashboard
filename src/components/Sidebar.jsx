import React from 'react';

/**
 * Sidebar — Navegación lateral del dashboard
 * Maneja la navegación entre secciones con iconos, highlight activo y toggle mobile.
 */

const NAV_ITEMS = [
  { id: 'overview', label: 'Resumen', icon: '📊', description: 'KPIs principales' },
  { id: 'charts', label: 'Análisis', icon: '📈', description: 'Gráficos financieros' },
  { id: 'ai', label: 'IA Insights', icon: '🤖', description: 'Resumen ejecutivo' },
];

export default function Sidebar({ activePage, onNavigate, company, isOpen, onToggle }) {
  return (
    <>
      {/* Overlay para cerrar en mobile */}
      {isOpen && <div className="sidebar-overlay" onClick={onToggle} aria-hidden="true" />}

      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`} aria-label="Navegación principal">
        {/* Logo / Brand */}
        <div className="sidebar__brand">
          <div className="sidebar__logo" aria-hidden="true">💹</div>
          <div className="sidebar__brand-text">
            <span className="sidebar__brand-name">FinDash</span>
            <span className="sidebar__brand-version">v1.0 — 2026</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="sidebar__nav">
          <span className="sidebar__nav-label">NAVEGACIÓN</span>
          <ul className="sidebar__list" role="menubar">
            {NAV_ITEMS.map((item) => (
              <li key={item.id} role="none">
                <button
                  className={`sidebar__item ${activePage === item.id ? 'sidebar__item--active' : ''}`}
                  onClick={() => {
                    onNavigate(item.id);
                    if (window.innerWidth <= 768) onToggle();
                  }}
                  role="menuitem"
                  aria-current={activePage === item.id ? 'page' : undefined}
                >
                  <span className="sidebar__item-icon" aria-hidden="true">{item.icon}</span>
                  <div className="sidebar__item-text">
                    <span className="sidebar__item-label">{item.label}</span>
                    <span className="sidebar__item-desc">{item.description}</span>
                  </div>
                  {activePage === item.id && <span className="sidebar__item-indicator" />}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Company info at bottom */}
        <div className="sidebar__footer">
          <div className="sidebar__company-badge">
            <span className="sidebar__company-icon" aria-hidden="true">🏢</span>
            <div className="sidebar__company-info">
              <span className="sidebar__company-name">{company}</span>
              <span className="sidebar__company-status">
                <span className="sidebar__status-dot" />
                Datos cargados
              </span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
