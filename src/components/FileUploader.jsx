import React, { useRef, useState } from 'react';
import { loadFile } from '../utils/dataLoader';

/**
 * FileUploader — Componente de carga de archivos JSON/CSV
 * Acepta archivos .json y .csv, los parsea y pasa al callback.
 */
export default function FileUploader({ onDataLoaded }) {
  const inputRef = useRef(null);
  const [status, setStatus] = useState('');

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setStatus('Procesando...');
      const data = await loadFile(file);
      onDataLoaded(data);
      setStatus(`✓ ${file.name} cargado correctamente`);
    } catch (err) {
      setStatus(`✗ Error: ${err.message}`);
    }

    // Reset para permitir cargar el mismo archivo de nuevo
    e.target.value = '';
  };

  return (
    <div className="file-uploader">
      <label className="file-uploader__button" tabIndex={0} role="button" aria-label="Importar archivo financiero">
        <span>📂</span>
        Importar JSON / CSV
        <input
          ref={inputRef}
          type="file"
          accept=".json,.csv"
          className="file-uploader__input"
          onChange={handleFileChange}
          aria-hidden="true"
        />
      </label>
      {status && (
        <p className="file-uploader__status" role="status" aria-live="polite">
          {status}
        </p>
      )}
    </div>
  );
}
