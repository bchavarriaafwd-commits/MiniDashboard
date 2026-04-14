import React from 'react';

/**
 * KPICard — Tarjeta individual de indicador financiero clave
 * Muestra el valor del KPI con contexto visual (icono, color, detalle).
 * @param {string} label - Nombre del KPI
 * @param {string} value - Valor formateado para mostrar
 * @param {string} detail - Texto explicativo debajo del valor
 * @param {string} icon - Emoji/icono visual
 * @param {string} color - Tema de color: 'blue' | 'green' | 'amber' | 'red'
 */
export default function KPICard({ label, value, detail, icon, color = 'blue' }) {
  return (
    <article
      className={`kpi-card kpi-card--${color} animate-in`}
      role="region"
      aria-label={`${label}: ${value}`}
    >
      <div className="kpi-card__header">
        <span className="kpi-card__label">{label}</span>
        <div className={`kpi-card__icon kpi-card__icon--${color}`} aria-hidden="true">
          {icon}
        </div>
      </div>
      <p className={`kpi-card__value kpi-card__value--${color}`}>{value}</p>
      {detail && <p className="kpi-card__detail">{detail}</p>}
    </article>
  );
}
