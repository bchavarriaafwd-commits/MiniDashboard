/**
 * dataLoader.js
 * Utilidades para cargar y parsear datos financieros desde JSON y CSV.
 */
import Papa from 'papaparse';

/**
 * Carga y parsea un archivo JSON
 * @param {File} file - Archivo JSON del input
 * @returns {Promise<Object>} Datos parseados
 */
export function loadJSONData(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        resolve(data);
      } catch (err) {
        reject(new Error('Error al parsear JSON: ' + err.message));
      }
    };
    reader.onerror = () => reject(new Error('Error al leer el archivo'));
    reader.readAsText(file);
  });
}

/**
 * Carga y parsea un archivo CSV.
 * Espera columnas: month, revenue, costs, expenses
 * @param {File} file - Archivo CSV del input
 * @returns {Promise<Object>} Datos en formato compatible con financialData.json
 */
export function loadCSVData(file) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors.length > 0) {
          reject(new Error('Error en CSV: ' + results.errors[0].message));
          return;
        }

        // Transformar CSV a formato esperado
        const monthly = results.data.map((row) => ({
          month: row.month || row.Month || row.mes || row.Mes,
          revenue: Number(row.revenue || row.Revenue || row.ingresos || row.Ingresos || 0),
          costs: Number(row.costs || row.Costs || row.costos || row.Costos || 0),
          expenses: Number(row.expenses || row.Expenses || row.gastos || row.Gastos || 0),
        }));

        resolve({
          company: 'Archivo Importado',
          year: new Date().getFullYear(),
          currency: 'USD',
          fixedExpenses: 50000,
          sellingPrice: 150,
          variableCost: 85,
          totalInvestment: 500000,
          monthly,
        });
      },
      error: (err) => reject(new Error('Error al parsear CSV: ' + err.message)),
    });
  });
}

/**
 * Detecta tipo de archivo y lo carga apropiadamente
 * @param {File} file - Archivo a cargar
 * @returns {Promise<Object>} Datos financieros parseados
 */
export async function loadFile(file) {
  const extension = file.name.split('.').pop().toLowerCase();

  if (extension === 'json') {
    return loadJSONData(file);
  } else if (extension === 'csv') {
    return loadCSVData(file);
  } else {
    throw new Error('Formato no soportado. Usa archivos .json o .csv');
  }
}
