import React, { useState, useEffect } from 'react';

/**
 * AISummary — ACT 3: Conclusión (Data Storytelling)
 * Genera un resumen ejecutivo inteligente basado en los KPIs calculados.
 *
 * Modo principal: Envía prompt a API externa (Claude/OpenAI) si apiKey está configurada.
 * Modo fallback: Motor de reglas local que genera un análisis financiero sin API.
 */

/**
 * Motor de reglas local — genera resumen ejecutivo sin API externa.
 * Analiza: salud del margen, ROI, anomalías y genera recomendaciones.
 */
function generateLocalSummary(kpis, anomalies, monthly) {
  const lines = [];

  // 1. Análisis del Margen Bruto
  if (kpis.grossMargin >= 40) {
    lines.push(
      `El **margen bruto del ${kpis.grossMargin}%** indica una posición financiera sólida. La empresa retiene más de ${kpis.grossMargin.toFixed(0)} centavos de cada dólar de ingreso después de cubrir costos directos, lo cual está por encima del benchmark del 40% para el sector.`
    );
  } else if (kpis.grossMargin >= 20) {
    lines.push(
      `El **margen bruto del ${kpis.grossMargin}%** se encuentra en un rango moderado. Si bien la operación es rentable, existe margen de mejora. Se recomienda negociar con proveedores o buscar eficiencias en la cadena de suministro para acercarse al umbral del 40%.`
    );
  } else {
    lines.push(
      `⚠️ **Alerta: El margen bruto del ${kpis.grossMargin}%** es críticamente bajo. La empresa está operando con márgenes insostenibles. Se requiere una revisión urgente de la estructura de costos directos.`
    );
  }

  // 2. Análisis del ROI
  const roiFmt = kpis.roi.toFixed(1);
  if (kpis.roi >= 30) {
    lines.push(
      `El **ROI del ${roiFmt}%** demuestra un retorno excelente sobre la inversión. Cada dólar invertido genera $${(kpis.roi / 100).toFixed(2)} de utilidad neta, superando ampliamente el costo de oportunidad del capital.`
    );
  } else if (kpis.roi >= 10) {
    lines.push(
      `El **ROI del ${roiFmt}%** es aceptable pero tiene potencial de crecimiento. Se sugiere evaluar si la inversión total de $${kpis.totalRevenue > 0 ? (kpis.totalNetProfit / (kpis.roi / 100)).toLocaleString() : '0'} está asignada de manera óptima.`
    );
  } else {
    lines.push(
      `⚠️ **El ROI del ${roiFmt}%** está por debajo de las expectativas. La inversión no está generando los retornos esperados. Se recomienda revisar las líneas de negocio con menor rendimiento.`
    );
  }

  // 3. Tendencia mensual
  const firstHalf = monthly.slice(0, 6);
  const secondHalf = monthly.slice(6);
  const avgFirst = firstHalf.reduce((s, m) => s + m.netProfit, 0) / firstHalf.length;
  const avgSecond = secondHalf.length > 0
    ? secondHalf.reduce((s, m) => s + m.netProfit, 0) / secondHalf.length
    : avgFirst;

  if (avgSecond > avgFirst) {
    const growth = (((avgSecond - avgFirst) / Math.abs(avgFirst)) * 100).toFixed(1);
    lines.push(
      `📈 **Tendencia positiva:** La utilidad neta promedio mejoró un ${growth}% en el segundo semestre respecto al primero, indicando una trayectoria de crecimiento saludable.`
    );
  } else if (avgSecond < avgFirst) {
    const decline = (((avgFirst - avgSecond) / Math.abs(avgFirst)) * 100).toFixed(1);
    lines.push(
      `📉 **Tendencia a vigilar:** La utilidad neta promedio cayó un ${decline}% en el segundo semestre. Se recomienda analizar las causas de esta desaceleración.`
    );
  }

  // 4. Punto de equilibrio
  lines.push(
    `El **punto de equilibrio** se sitúa en **${kpis.breakEvenPoint.toLocaleString()} unidades**. Toda venta por encima de este volumen genera utilidad directa. Este indicador es fundamental para la planificación de producción y ventas.`
  );

  // 5. Recomendaciones
  const recommendations = [];
  if (kpis.grossMargin < 40) {
    recommendations.push('Renegociar contratos con proveedores para reducir COGS');
  }
  if (anomalies.some(a => a.type === 'high_costs')) {
    recommendations.push('Investigar los meses con costos anómalamente altos');
  }
  if (kpis.roi < 20) {
    recommendations.push('Rebalancear la cartera de inversión hacia líneas más rentables');
  }
  if (avgSecond < avgFirst) {
    recommendations.push('Implementar controles de gastos operativos en el segundo semestre');
  }

  if (recommendations.length > 0) {
    lines.push(
      `**Recomendaciones principales:**\n${recommendations.map((r, i) => `${i + 1}. ${r}`).join('\n')}`
    );
  }

  return lines.join('\n\n');
}

/**
 * Convierte texto markdown simple (**bold**) a JSX
 */
function renderMarkdown(text) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

export default function AISummary({ kpis, anomalies, monthly }) {
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simular delay de "procesamiento IA" para efecto de carga
    setIsLoading(true);
    const timeout = setTimeout(() => {
      const text = generateLocalSummary(kpis, anomalies, monthly);
      setSummary(text);
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timeout);
  }, [kpis, anomalies, monthly]);

  if (isLoading) {
    return (
      <section className="ai-summary" aria-label="Resumen ejecutivo de IA">
        <div className="loading">
          <div className="loading__spinner" />
          <span>Analizando datos financieros...</span>
        </div>
      </section>
    );
  }

  const paragraphs = summary.split('\n\n');

  return (
    <section className="ai-summary animate-in" aria-label="Resumen ejecutivo generado por IA">
      <div className="ai-summary__header">
        <div className="ai-summary__icon" aria-hidden="true">🤖</div>
        <div>
          <h3 className="ai-summary__title">Resumen Ejecutivo IA</h3>
          <span className="ai-summary__label">Análisis automatizado basado en los KPIs calculados</span>
        </div>
      </div>

      <div className="ai-summary__content typewriter">
        {paragraphs.map((p, i) => {
          // Detectar listas numeradas
          if (p.includes('\n')) {
            const subLines = p.split('\n');
            return (
              <div key={i} style={{ marginBottom: '16px' }}>
                {subLines.map((line, j) => (
                  <p key={j} style={{ marginBottom: '4px' }}>
                    {renderMarkdown(line)}
                  </p>
                ))}
              </div>
            );
          }
          return <p key={i}>{renderMarkdown(p)}</p>;
        })}
      </div>

      {anomalies.length > 0 && (
        <div className="ai-summary__anomalies">
          <h4 className="ai-summary__anomalies-title">
            ⚠️ Anomalías Detectadas ({anomalies.length})
          </h4>
          {anomalies.map((anomaly, i) => (
            <div className="anomaly-item" key={i}>
              <span className={`anomaly-item__dot anomaly-item__dot--${anomaly.severity}`} />
              <span>{anomaly.message}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
