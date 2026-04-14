import React from 'react';
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend
} from 'recharts';

/**
 * CostBreakdownChart — Desglose de distribución financiera anual.
 * Donut chart mostrando Costos, Gastos y Utilidad Neta como proporción del ingreso total.
 */

const COLORS = ['#F59E0B', '#EF4444', '#10B981'];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;

  const fmt = (v) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(v);

  return (
    <div style={{
      background: '#111827',
      border: '1px solid rgba(148,163,184,0.15)',
      borderRadius: '10px',
      padding: '12px 16px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.5)'
    }}>
      <p style={{ color: payload[0].payload.fill, fontWeight: 600, fontSize: '13px' }}>
        {payload[0].name}: <strong>{fmt(payload[0].value)}</strong>
      </p>
      <p style={{ color: '#94A3B8', fontSize: '12px', marginTop: '4px' }}>
        {payload[0].payload.percentage}% del ingreso total
      </p>
    </div>
  );
};

const renderLabel = ({ name, percentage }) => `${percentage}%`;

export default function CostBreakdownChart({ kpis }) {
  const data = [
    {
      name: 'Costos Directos',
      value: kpis.totalCosts,
      percentage: ((kpis.totalCosts / kpis.totalRevenue) * 100).toFixed(1),
      fill: COLORS[0],
    },
    {
      name: 'Gastos Operativos',
      value: kpis.totalExpenses,
      percentage: ((kpis.totalExpenses / kpis.totalRevenue) * 100).toFixed(1),
      fill: COLORS[1],
    },
    {
      name: 'Utilidad Neta',
      value: kpis.totalNetProfit,
      percentage: ((kpis.totalNetProfit / kpis.totalRevenue) * 100).toFixed(1),
      fill: COLORS[2],
    },
  ];

  return (
    <div className="chart-card animate-in" role="img" aria-label="Distribución de costos, gastos y utilidad neta">
      <h3 className="chart-card__title">Distribución Financiera</h3>
      <p className="chart-card__subtitle">Proporción sobre ingreso total</p>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={110}
            paddingAngle={3}
            dataKey="value"
            label={renderLabel}
            labelLine={false}
            stroke="none"
          >
            {data.map((entry, idx) => (
              <Cell key={idx} fill={COLORS[idx]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: '13px', paddingTop: '12px' }}
            iconType="circle"
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
