import React, { useState, useMemo } from 'react';
import defaultData from './data/financialData.json';
import { processFinancialData } from './utils/financialCalculations';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import FileUploader from './components/FileUploader';
import KPISection from './components/KPISection';
import RevenueExpensesChart from './components/RevenueExpensesChart';
import CostBreakdownChart from './components/CostBreakdownChart';
import ProfitBarChart from './components/ProfitBarChart';
import AISummary from './components/AISummary';

/**
 * App — Componente raíz del Mini Dashboard Financiero Inteligente
 *
 * Layout: Sidebar (nav) + Main Content Area
 * Navegación por páginas:
 *   - overview: KPI Cards (ACT 1)
 *   - charts:   Gráficos comparativos (ACT 2)
 *   - ai:       Resumen ejecutivo IA (ACT 3)
 */
export default function App() {
  const [rawData, setRawData] = useState(defaultData);
  const [activePage, setActivePage] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const processedData = useMemo(() => {
    try {
      return processFinancialData(rawData);
    } catch (err) {
      console.error('Error procesando datos financieros:', err);
      return null;
    }
  }, [rawData]);

  const handleDataLoaded = (newData) => {
    setRawData(newData);
    setActivePage('overview');
  };

  if (!processedData) {
    return (
      <div className="app-layout">
        <div className="main-content">
          <div className="loading">
            <div className="loading__spinner" />
            <span>Error al procesar los datos financieros. Verifica el formato del archivo.</span>
          </div>
        </div>
      </div>
    );
  }

  const PAGE_TITLES = {
    overview: 'Resumen General',
    charts: 'Análisis Financiero',
    ai: 'IA Insights',
  };

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        company={processedData.company}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      <main className="main-content">
        {/* Top bar */}
        <div className="topbar">
          <button
            className="topbar__menu-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Abrir menú de navegación"
          >
            <span className="topbar__hamburger">
              <span />
              <span />
              <span />
            </span>
          </button>
          <div className="topbar__left">
            <h2 className="topbar__title">{PAGE_TITLES[activePage]}</h2>
            <span className="topbar__breadcrumb">
              {processedData.company} / {processedData.year}
            </span>
          </div>
          <FileUploader onDataLoaded={handleDataLoaded} />
        </div>

        {/* Page content */}
        <div className="page-content">
          {activePage === 'overview' && (
            <div className="page-transition" key="overview">
              <Header
                company={processedData.company}
                year={processedData.year}
                currency={processedData.currency}
              />
              <KPISection kpis={processedData.kpis} currency={processedData.currency} />

              {/* Mini preview of charts */}
              <div className="section-label">
                <span className="section-label__text">Vista rápida</span>
                <button
                  className="section-label__link"
                  onClick={() => setActivePage('charts')}
                >
                  Ver análisis completo →
                </button>
              </div>
              <RevenueExpensesChart data={processedData.monthly} />
            </div>
          )}

          {activePage === 'charts' && (
            <div className="page-transition" key="charts">
              <RevenueExpensesChart data={processedData.monthly} />
              <div className="charts-row">
                <CostBreakdownChart kpis={processedData.kpis} />
                <ProfitBarChart data={processedData.monthly} />
              </div>
            </div>
          )}

          {activePage === 'ai' && (
            <div className="page-transition" key="ai">
              {/* KPI summary strip for context */}
              <div className="kpi-strip">
                <div className="kpi-strip__item">
                  <span className="kpi-strip__label">Margen Bruto</span>
                  <span className="kpi-strip__value kpi-strip__value--blue">{processedData.kpis.grossMargin}%</span>
                </div>
                <div className="kpi-strip__item">
                  <span className="kpi-strip__label">ROI</span>
                  <span className="kpi-strip__value kpi-strip__value--green">{processedData.kpis.roi}%</span>
                </div>
                <div className="kpi-strip__item">
                  <span className="kpi-strip__label">Utilidad Neta</span>
                  <span className="kpi-strip__value kpi-strip__value--green">
                    {new Intl.NumberFormat('en-US', { style: 'currency', currency: processedData.currency }).format(processedData.kpis.totalNetProfit)}
                  </span>
                </div>
              </div>
              <AISummary
                kpis={processedData.kpis}
                anomalies={processedData.anomalies}
                monthly={processedData.monthly}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
