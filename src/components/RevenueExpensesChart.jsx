import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from 'recharts';

/**
 * RevenueExpensesChart — ACT 2: Desarrollo (Data Storytelling)
 * Gráfico de líneas comparando Ingresos vs Costos vs Gastos a lo largo del año.
 * El azul (ingresos) siempre debe estar visualmente por encima del rojo (gastos).
 */

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  const fmt = (v) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(v);

  return (
    <div style={{
      background: '#111827',
      border: '1px solid rgba(148,163,184,0.15)',
      borderRadius: '10px',
      padding: '14px 18px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.5)'
    }}>
      <p style={{ color: '#F1F5F9', fontWeight: 600, marginBottom: '8px', fontSize: '14px' }}>
        {label}
      </p>
      {payload.map((entry, i) => (
        <p key={i} style={{ color: entry.color, fontSize: '13px', margin: '4px 0' }}>
          {entry.name}: <strong>{fmt(entry.value)}</strong>
        </p>
      ))}
    </div>
  );
};

export default function RevenueExpensesChart({ data }) {
  return (
    <div className="chart-card chart-card--full animate-in" role="img" aria-label="Gráfico de Ingresos vs Costos vs Gastos mensuales">
      <h3 className="chart-card__title">Ingresos vs Costos vs Gastos</h3>
      <p className="chart-card__subtitle">Comparativa mensual — Evolución anual 2026</p>
      <ResponsiveContainer width="100%" height={360}>
        <LineChart data={data} margin={{ top: 10, right: 30, left: 10, bottom: 5 }}>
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
          <Legend
            wrapperStyle={{ paddingTop: '16px', fontSize: '13px' }}
            iconType="circle"
          />
          <Line
            type="monotone"
            dataKey="revenue"
            name="Ingresos"
            stroke="#3B82F6"
            strokeWidth={3}
            dot={{ r: 4, fill: '#3B82F6', strokeWidth: 0 }}
            activeDot={{ r: 6, stroke: '#3B82F6', strokeWidth: 2, fill: '#111827' }}
          />
          <Line
            type="monotone"
            dataKey="costs"
            name="Costos"
            stroke="#F59E0B"
            strokeWidth={2.5}
            dot={{ r: 3.5, fill: '#F59E0B', strokeWidth: 0 }}
            activeDot={{ r: 5.5, stroke: '#F59E0B', strokeWidth: 2, fill: '#111827' }}
          />
          <Line
            type="monotone"
            dataKey="expenses"
            name="Gastos"
            stroke="#EF4444"
            strokeWidth={2}
            strokeDasharray="6 3"
            dot={{ r: 3, fill: '#EF4444', strokeWidth: 0 }}
            activeDot={{ r: 5, stroke: '#EF4444', strokeWidth: 2, fill: '#111827' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
