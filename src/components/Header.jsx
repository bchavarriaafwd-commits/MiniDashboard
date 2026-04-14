import React from 'react';

/**
 * Header — Encabezado del dashboard
 * Muestra nombre de empresa, año y badge de estado.
 */
export default function Header({ company, year, currency }) {
  return (
    <div className="header__info">
      <h1 className="header__company">{company}</h1>
      <p className="header__subtitle">
        Dashboard Financiero {year}
        <span className="header__badge">
          {currency} &middot; Datos en vivo
        </span>
      </p>
    </div>
  );
}
