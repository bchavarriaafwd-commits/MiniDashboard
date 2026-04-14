/**
 * financialCalculations.js
 * Módulo de lógica financiera pura — sin efectos secundarios.
 * Cada función valida entradas para evitar "alucinaciones" financieras.
 */

/**
 * Margen Bruto = (Ingresos - Costos) / Ingresos
 * Indica qué porcentaje de cada dólar de ingreso queda después de cubrir costos directos.
 * @param {number} revenue - Ingresos totales
 * @param {number} costs - Costos directos (COGS)
 * @returns {number} Porcentaje de margen bruto (0-100)
 */
export function calculateGrossMargin(revenue, costs) {
  if (typeof revenue !== 'number' || typeof costs !== 'number') {
    throw new Error('Revenue y costs deben ser números');
  }
  if (revenue === 0) return 0; // Evitar división por cero
  if (revenue < 0) throw new Error('Revenue no puede ser negativo');

  return ((revenue - costs) / revenue) * 100;
}

/**
 * ROI = (Utilidad Neta / Inversión Total) * 100
 * Mide el retorno porcentual sobre la inversión realizada.
 * @param {number} netProfit - Utilidad neta (Ingresos - Costos - Gastos)
 * @param {number} totalInvestment - Inversión total
 * @returns {number} Porcentaje de ROI
 */
export function calculateROI(netProfit, totalInvestment) {
  if (typeof netProfit !== 'number' || typeof totalInvestment !== 'number') {
    throw new Error('netProfit y totalInvestment deben ser números');
  }
  if (totalInvestment === 0) return 0; // Evitar división por cero
  if (totalInvestment < 0) throw new Error('Inversión no puede ser negativa');

  return (netProfit / totalInvestment) * 100;
}

/**
 * Punto de Equilibrio = Gastos Fijos / (Precio de Venta - Costo Variable)
 * Cantidad mínima de unidades a vender para cubrir todos los costos.
 * @param {number} fixedExpenses - Gastos fijos mensuales
 * @param {number} sellingPrice - Precio de venta por unidad
 * @param {number} variableCost - Costo variable por unidad
 * @returns {number} Unidades necesarias para el punto de equilibrio
 */
export function calculateBreakEvenPoint(fixedExpenses, sellingPrice, variableCost) {
  if (typeof fixedExpenses !== 'number' || typeof sellingPrice !== 'number' || typeof variableCost !== 'number') {
    throw new Error('Todos los parámetros deben ser números');
  }
  const contribution = sellingPrice - variableCost;
  if (contribution <= 0) {
    throw new Error('El precio de venta debe ser mayor que el costo variable');
  }

  return Math.ceil(fixedExpenses / contribution);
}

/**
 * Utilidad Neta = Ingresos - Costos - Gastos
 * @param {number} revenue - Ingresos
 * @param {number} costs - Costos directos
 * @param {number} expenses - Gastos operativos
 * @returns {number} Utilidad neta
 */
export function calculateNetProfit(revenue, costs, expenses) {
  if (typeof revenue !== 'number' || typeof costs !== 'number' || typeof expenses !== 'number') {
    throw new Error('Todos los parámetros deben ser números');
  }
  return revenue - costs - expenses;
}

/**
 * Detecta anomalías comparando cada mes contra el promedio.
 * Un mes es anómalo si alguna métrica varía más de un 15% respecto al promedio.
 * @param {Array} monthlyData - Datos mensuales con revenue, costs, expenses
 * @returns {Array} Lista de anomalías detectadas
 */
export function detectAnomalies(monthlyData) {
  if (!Array.isArray(monthlyData) || monthlyData.length === 0) return [];

  const avgRevenue = monthlyData.reduce((s, m) => s + m.revenue, 0) / monthlyData.length;
  const avgCosts = monthlyData.reduce((s, m) => s + m.costs, 0) / monthlyData.length;
  const avgExpenses = monthlyData.reduce((s, m) => s + m.expenses, 0) / monthlyData.length;

  const anomalies = [];
  const THRESHOLD = 0.15; // 15%

  monthlyData.forEach((m) => {
    // Costo excesivamente alto respecto al promedio
    if (m.costs > avgCosts * (1 + THRESHOLD)) {
      anomalies.push({
        month: m.month,
        type: 'high_costs',
        severity: 'warning',
        message: `Costos en ${m.month} ($${m.costs.toLocaleString()}) superan el promedio en ${(((m.costs - avgCosts) / avgCosts) * 100).toFixed(1)}%`,
        value: m.costs,
        average: avgCosts,
      });
    }

    // Ingresos inusualmente bajos
    if (m.revenue < avgRevenue * (1 - THRESHOLD)) {
      anomalies.push({
        month: m.month,
        type: 'low_revenue',
        severity: 'alert',
        message: `Ingresos en ${m.month} ($${m.revenue.toLocaleString()}) están ${(((avgRevenue - m.revenue) / avgRevenue) * 100).toFixed(1)}% por debajo del promedio`,
        value: m.revenue,
        average: avgRevenue,
      });
    }

    // Margen bruto excesivamente bajo (<20%)
    const margin = m.revenue > 0 ? ((m.revenue - m.costs) / m.revenue) * 100 : 0;
    if (margin < 20) {
      anomalies.push({
        month: m.month,
        type: 'low_margin',
        severity: 'critical',
        message: `Margen bruto en ${m.month} es alarmantemente bajo: ${margin.toFixed(1)}%`,
        value: margin,
        average: null,
      });
    }
  });

  return anomalies;
}

/**
 * Procesa datos financieros crudos y enriquece cada mes con KPIs calculados.
 * @param {Object} rawData - Datos financieros crudos del JSON
 * @returns {Object} Datos enriquecidos con KPIs globales y mensuales
 */
export function processFinancialData(rawData) {
  const { monthly, fixedExpenses, sellingPrice, variableCost, totalInvestment } = rawData;

  // Calcular KPIs por mes
  const enrichedMonthly = monthly.map((m) => {
    const netProfit = calculateNetProfit(m.revenue, m.costs, m.expenses);
    const grossMargin = calculateGrossMargin(m.revenue, m.costs);
    return {
      ...m,
      netProfit,
      grossMargin: parseFloat(grossMargin.toFixed(2)),
    };
  });

  // Totales anuales
  const totalRevenue = monthly.reduce((s, m) => s + m.revenue, 0);
  const totalCosts = monthly.reduce((s, m) => s + m.costs, 0);
  const totalExpenses = monthly.reduce((s, m) => s + m.expenses, 0);
  const totalNetProfit = calculateNetProfit(totalRevenue, totalCosts, totalExpenses);

  // KPIs globales
  const grossMargin = calculateGrossMargin(totalRevenue, totalCosts);
  const roi = calculateROI(totalNetProfit, totalInvestment);
  const breakEvenPoint = calculateBreakEvenPoint(fixedExpenses, sellingPrice, variableCost);
  const anomalies = detectAnomalies(monthly);

  return {
    company: rawData.company,
    year: rawData.year,
    currency: rawData.currency,
    monthly: enrichedMonthly,
    kpis: {
      totalRevenue,
      totalCosts,
      totalExpenses,
      totalNetProfit,
      grossMargin: parseFloat(grossMargin.toFixed(2)),
      roi: parseFloat(roi.toFixed(2)),
      breakEvenPoint,
    },
    anomalies,
  };
}
