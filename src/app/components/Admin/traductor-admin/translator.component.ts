import { Component, OnInit } from '@angular/core';
import * as XLSX from 'xlsx';

interface PalabraDiccionario {
  _id: string;
  source: string;
  target: string;
  type: string;
}

const API_URL = '/traductor';

@Component({
  selector: 'app-admin',
  templateUrl: './translator.component.html',
  styleUrls: ['./translator.component.css']
})
export class TraductorAdminComponent implements OnInit {

  selectedFile = '';
  searchText = '';
  itemsPorPagina = 10;
  paginaActual = 1;

  palabras: PalabraDiccionario[] = [];

  cargando = false;
  mensaje = '';
  error = '';

  // Previsualización antes de importar (confirmación previa)
  pendientes: { source: string; target: string; type: string }[] = [];
  hayPendientes = false;

  // Resumen de la última importación
  resumen: null | {
    total_insertadas: number;
    total_actualizadas: number;
    total_duplicadas: number;
    total_procesadas: number;
  } = null;

  async ngOnInit(): Promise<void> {
    await this.loadDictionary();
  }

  // ===== Cargar diccionario real desde el backend (Mongo) =====
  async loadDictionary(): Promise<void> {
    try {
      const resp = await fetch(`${API_URL}/dictionary`);
      const data = await resp.json();
      this.palabras = Array.isArray(data) ? data : [];
      this.paginaActual = 1;
    } catch (e) {
      this.palabras = [];
      this.error = 'No se pudo cargar el diccionario.';
    }
  }

  // ===== Plantilla descargable (Español | Runa Shimi | Tipo de palabra) =====
  descargarPlantilla(): void {
    const filas = [
      { 'Español': 'Casa', 'Runa Shimi': 'Wasi', 'Tipo de palabra': 'Sustantivo' },
      { 'Español': 'Agua', 'Runa Shimi': 'Yaku', 'Tipo de palabra': 'Sustantivo' },
      { 'Español': 'Buenos días', 'Runa Shimi': 'Alli puncha', 'Tipo de palabra': 'Saludo' }
    ];
    const hoja = XLSX.utils.json_to_sheet(filas);
    const libro = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(libro, hoja, 'Diccionario');
    XLSX.writeFile(libro, 'plantilla-diccionario.xlsx');
  }

  // ===== Selección y parseo del Excel en el navegador =====
  onFileSelected(event: any): void {
    const file = event.target.files && event.target.files[0];
    if (!file) {
      return;
    }
    this.selectedFile = file.name;
    this.resumen = null;
    this.error = '';
    this.mensaje = '';
    this.hayPendientes = false;
    this.pendientes = [];

    const reader = new FileReader();
    reader.onload = (e: any) => {
      try {
        const data = new Uint8Array(e.target.result);
        const libro = XLSX.read(data, { type: 'array' });
        const hoja = libro.Sheets[libro.SheetNames[0]];
        const filas: any[] = XLSX.utils.sheet_to_json(hoja, { defval: '' });

        // Filtrar filas con al menos Español y Runa Shimi, mapeando columnas
        const entradas = filas
          .map((f) => ({
            source: String(f['Español'] || '').trim(),
            target: String(f['Runa Shimi'] || f['runa shimi'] || '').trim(),
            type: String(f['Tipo de palabra'] || f['tipo de palabra'] || '').trim()
          }))
          .filter((e2) => e2.source && e2.target);

        if (entradas.length === 0) {
          this.error = 'El Excel no contiene filas válidas. Asegúrate de usar las columnas "Español", "Runa Shimi" y "Tipo de palabra".';
          return;
        }
        // Mostrar previsualización; NO importar hasta confirmar
        this.pendientes = entradas;
        this.hayPendientes = true;
        this.mensaje = `El archivo contiene ${entradas.length} fila(s) válidas. Revisa el resumen y confirma la importación.`;
      } catch (err) {
        this.error = 'No se pudo leer el archivo. Verifica que sea un Excel (.xlsx / .xls) válido.';
      }
    };
    reader.readAsArrayBuffer(file);
    event.target.value = '';
  }

  // ===== Confirmación manual antes de importar =====
  confirmarImportacion(): void {
    if (!this.pendientes.length) {
      return;
    }
    this.importar(this.pendientes);
  }

  cancelarImportacion(): void {
    this.pendientes = [];
    this.hayPendientes = false;
    this.selectedFile = '';
    this.mensaje = '';
    this.error = '';
    this.resumen = null;
  }

  // ===== Enviar al backend (detecta nuevas / actualizadas / duplicadas) =====
  async importar(entradas: { source: string; target: string; type: string }[]): Promise<void> {
    this.cargando = true;
    this.error = '';
    this.mensaje = '';
    try {
      const resp = await fetch(`${API_URL}/dictionary/import`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ entries: entradas })
      });
      const data = await resp.json();
      this.resumen = {
        total_insertadas: data.total_insertadas || 0,
        total_actualizadas: data.total_actualizadas || 0,
        total_duplicadas: data.total_duplicadas || 0,
        total_procesadas: data.total_procesadas || entradas.length
      };
      this.mensaje = 'Importación completada correctamente.';
      this.pendientes = [];
      this.hayPendientes = false;
      await this.loadDictionary();
    } catch (e) {
      this.error = 'No se pudo importar el diccionario. Verifica la conexión con el servidor.';
    } finally {
      this.cargando = false;
    }
  }

  // ===== Eliminar entrada =====
  async eliminar(id: string): Promise<void> {
    if (!confirm('¿Eliminar esta palabra del diccionario?')) {
      return;
    }
    this.error = '';
    try {
      const resp = await fetch(`${API_URL}/dictionary/${id}`, { method: 'DELETE' });
      if (!resp.ok) {
        const err = await resp.json().catch(() => ({}));
        this.error = err.detail || 'No se pudo eliminar la entrada.';
        return;
      }
      await this.loadDictionary();
    } catch (e) {
      this.error = 'No se pudo eliminar la entrada.';
    }
  }

  // ===== Filtro local de búsqueda =====
  palabrasFiltradas(): PalabraDiccionario[] {
    const q = (this.searchText || '').toLowerCase();
    if (!q) {
      return this.palabras;
    }
    return this.palabras.filter((p) =>
      (p.source || '').toLowerCase().includes(q) ||
      (p.target || '').toLowerCase().includes(q) ||
      (p.type || '').toLowerCase().includes(q)
    );
  }

  // ===== Paginación por secciones (10 por sección) =====
  totalSecciones(): number {
    const total = this.palabrasFiltradas().length;
    return Math.max(1, Math.ceil(total / this.itemsPorPagina));
  }

  listaPaginada(): PalabraDiccionario[] {
    const total = this.palabrasFiltradas().length;
    if (total === 0) {
      return [];
    }
    const maxPagina = this.totalSecciones();
    if (this.paginaActual > maxPagina) {
      this.paginaActual = maxPagina;
    }
    const inicio = (this.paginaActual - 1) * this.itemsPorPagina;
    return this.palabrasFiltradas().slice(inicio, inicio + this.itemsPorPagina);
  }

  secciones(): number[] {
    const total = this.totalSecciones();
    const ventana = 7;
    const inicio = Math.min(Math.max(1, this.paginaActual - 3), Math.max(1, total - ventana + 1));
    const fin = Math.min(total, inicio + ventana - 1);
    const arr: number[] = [];
    for (let i = inicio; i <= fin; i++) {
      arr.push(i);
    }
    return arr;
  }

  irASeccion(p: number): void {
    const maxPagina = this.totalSecciones();
    this.paginaActual = Math.min(Math.max(1, p), maxPagina);
  }

  inicioLimpio(): number {
    if (this.palabrasFiltradas().length === 0) {
      return 0;
    }
    return (this.paginaActual - 1) * this.itemsPorPagina + 1;
  }

  finLimpio(): number {
    return Math.min(this.paginaActual * this.itemsPorPagina, this.palabrasFiltradas().length);
  }

  onBuscar(valor: string): void {
    this.searchText = valor;
    this.paginaActual = 1;
  }

}
