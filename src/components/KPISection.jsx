import React from 'react';
import KPICard from './KPICard';

/**
 * KPISection — ACT 1: Introducción (Data Storytelling)
 * Grid de 3 tarjetas con los KPIs financieros principales.
 * Formato: Margen Bruto, ROI, Punto de Equilibrio
 */
export default function KPISection({ kpis, currency }) {
  const formatCurrency = (val) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(val);

  return (
    <section className="kpi-section" aria-label="Indicadores clave de rendimiento">
      <KPICard
        label="Margen Bruto"
        value={`${kpis.grossMargin}%`}
        detail={`Ingresos: ${formatCurrency(kpis.totalRevenue)} — Costos: ${formatCurrency(kpis.totalCosts)}`}
        icon="📊"
        color={kpis.grossMargin >= 40 ? 'blue' : kpis.grossMargin >= 20 ? 'amber' : 'red'}
      />
      <KPICard
        label="ROI"
        value={`${kpis.roi}%`}
        detail={`Utilidad Neta: ${formatCurrency(kpis.totalNetProfit)}`}
        icon="📈"
        color={kpis.roi >= 30 ? 'green' : kpis.roi >= 10 ? 'amber' : 'red'}
      />
      <KPICard
        label="Punto de Equilibrio"
        value={`${kpis.breakEvenPoint.toLocaleString()} uds`}
        detail="Unidades mínimas para cubrir costos fijos"
        icon="⚖️"
        color="amber"
      />
    </section>
  );
}
