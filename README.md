# 📊 Mini Dashboard Financiero Inteligente

Dashboard financiero interactivo construido con **React + Vite + Recharts** que transforma datos financieros (JSON/CSV) en una experiencia visual intuitiva con análisis de IA.

## 🚀 Características

- **3 KPIs Financieros**: Margen Bruto, ROI y Punto de Equilibrio
- **Gráficos Interactivos**: Líneas, Donut y Barras con Recharts
- **Resumen IA**: Análisis automático con detección de anomalías
- **Importar Datos**: Soporte para archivos JSON y CSV
- **Diseño Responsivo**: Desktop, Tablet y Mobile
- **Accesible**: WCAG 2.2 (contraste 4.5:1)
- **Dark Theme**: Glassmorphism + psicología del color

## 🛠️ Tecnologías

- React 18+
- Vite
- Recharts
- PapaParse (parser CSV)
- Vanilla CSS (custom properties)

## 📦 Instalación

```bash
npm install
npm run dev
```

Abre http://localhost:5173 en tu navegador.

## 📁 Estructura

```
src/
├── components/       # Componentes React (UI)
│   ├── Sidebar.jsx
│   ├── Header.jsx
│   ├── KPICard.jsx
│   ├── KPISection.jsx
│   ├── RevenueExpensesChart.jsx
│   ├── CostBreakdownChart.jsx
│   ├── ProfitBarChart.jsx
│   ├── AISummary.jsx
│   └── FileUploader.jsx
├── utils/            # Lógica financiera
│   ├── financialCalculations.js
│   └── dataLoader.js
├── data/             # Datos de ejemplo
│   └── financialData.json
├── App.jsx           # Componente raíz
├── main.jsx          # Entry point
└── index.css         # Design system
```

## 📊 Datos de Prueba

El archivo `datos_financieros.csv` incluido puede importarse desde el botón "Importar JSON/CSV" en la barra superior del dashboard.

## 📐 Fórmulas Financieras

| KPI | Fórmula |
|-----|---------|
| Margen Bruto | (Ingresos - Costos) / Ingresos × 100 |
| ROI | Utilidad Neta / Inversión Total × 100 |
| Punto de Equilibrio | Gastos Fijos / (Precio Venta - Costo Variable) |
