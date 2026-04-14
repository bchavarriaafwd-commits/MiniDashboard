import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, ReferenceLine
} from 'recharts';

/**
 * ProfitBarChart — Gráfico de barras de utilidad neta mensual.
 * Barras verdes para meses con ganancia, rojas para meses con pérdida.
 * Línea de referencia en $0 para contexto visual.
 */

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  const value = payload[0].value;
  const fmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  const isPositive = value >= 0;

  return (
    <div style={{
      background: '#111827',
      border: '1px solid rgba(148,163,184,0.15)',
      borderRadius: '10px',
      padding: '12px 16px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.5)'
    }}>
      <p style={{ color: '#F1F5F9', fontWeight: 600, fontSize: '14px', marginBottom: '4px' }}>
        {label}
      </p>
      <p style={{ color: isPositive ? '#10B981' : '#EF4444', fontSize: '13px' }}>
        Utilidad Neta: <strong>{fmt}</strong>
      </p>
    </div>
  );
};

export default function ProfitBarChart({ data }) {
  return (
    <div className="chart-card animate-in" role="img" aria-label="Gráfico de utilidad neta mensual">
      <h3 className="chart-card__title">Utilidad Neta Mensual</h3>
      <p className="chart-card__subtitle">Ganancia después de costos y gastos</p>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 10, right: 20, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#64748B', fontSize: 12 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#64748B', fontSize: 12 }}
            tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine y={0} stroke="#475569" strokeDasharray="3 3" />
          <Bar
            dataKey="netProfit"
            name="Utilidad Neta"
            radius={[4, 4, 0, 0]}
            maxBarSize={40}
          >
            {data.map((entry, idx) => (
              <Cell
                key={idx}
                fill={entry.netProfit >= 0 ? '#10B981' : '#EF4444'}
                fillOpacity={0.85}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
