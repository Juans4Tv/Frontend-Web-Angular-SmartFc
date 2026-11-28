import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';

interface DiccionarioPalabra {
  _id: number;
  source: string;
  target: string;
  type: string;
  color: string;
}

interface CardInfo {
  title: string;
  color: string;
  text: string;
  icon: string;
  svgPath: string;
  svgCircles: { cx: number; cy: number; r: number }[];
}

const API_URL = '/traductor';
const COLORS = ['#FFC300', '#6A994E', '#E03244', '#1D82E6', '#6c2477', '#FFC300'];

const DEFAULT_PALABRAS: DiccionarioPalabra[] = [
  { _id: 1, source: 'Gracias', target: 'Yupaychani', type: 'Sustantivo', color: COLORS[0] },
  { _id: 2, source: 'Hola', target: 'Imanalla', type: 'Saludo', color: COLORS[1] },
  { _id: 3, source: 'Tierra', target: 'Allpa', type: 'Sustantivo', color: COLORS[2] },
  { _id: 4, source: 'Agua', target: 'Yaku', type: 'Sustantivo', color: COLORS[3] },
  { _id: 5, source: 'Sol', target: 'Inti', type: 'Sustantivo', color: COLORS[4] },
  { _id: 6, source: 'Luna', target: 'Killa', type: 'Sustantivo', color: COLORS[5] },
  { _id: 7, source: 'Cielo', target: "Q'illqa", type: 'Sustantivo', color: COLORS[0] },
  { _id: 8, source: 'Estrella', target: 'Chaska', type: 'Sustantivo', color: COLORS[1] },
];

@Component({
  selector: 'app-translator',
  templateUrl: './translator.component.html',
  styleUrls: ['./translator.component.css'],
})
export class TraductorComponent implements OnInit, OnDestroy {
  isMobile = window.innerWidth < 768;
  isMobileLg = window.innerWidth < 1024;

  // Header
  mobileMenuOpen = false;

  // Traductor
  text = '';
  translatedText = '';
  isEspanolToRuna = true;
  loading = false;
  error = '';

  // Diccionario
  searchTerm = '';
  paginaActual = 1;
  copiedId: number | null = null;
  palabras: DiccionarioPalabra[] = DEFAULT_PALABRAS;
  letraSeleccionada: string | null = null;
  readonly itemsPorPagina = 6;

  readonly alfabet = ['A', 'ch', 'h', 'i', 'k', 'l', 'll', 'm', 'n', 'ñ', 'p', 'r', 's', 'sh', 't', 'ts', 'u', 'w', 'y'];

  readonly reglasLetras: Record<string, string> = {
    k: 'Reemplaza C y Q',
    h: 'Reemplaza G y J',
    p: 'Reemplaza B, V y F',
    t: 'Reemplaza D',
  };

  readonly cardsInfo: CardInfo[] = [
    {
      title: 'Origen',
      color: '#FFC300',
      text: 'El Runa Shimi es hablado por millones de personas en Ecuador, Perú, Bolivia y Colombia. Es la lengua del pueblo Inca y sus descendientes.',
      icon: '⛰️',
      svgPath: 'M0,0 L100,0 L100,20 C85,35 75,5 50,25 C25,45 15,10 0,20 Z',
      svgCircles: [{ cx: 85, cy: 25, r: 2.5 }, { cx: 18, cy: 30, r: 1.5 }],
    },
    {
      title: 'Cosmovisión',
      color: '#3D8C56',
      text: 'Representa el Sumak Kawsay (Buen Vivir), una filosofía de vida en armonía con la Pachamama (Madre Tierra) y la comunidad.',
      icon: '🌿',
      svgPath: 'M0,0 L100,0 L100,15 C80,30 70,-5 40,20 C20,35 10,15 0,25 Z',
      svgCircles: [{ cx: 90, cy: 22, r: 2 }, { cx: 10, cy: 32, r: 2 }],
    },
    {
      title: 'Preservación',
      color: '#E03244',
      text: 'Ayuda a preservar esta lengua ancestral. Cada palabra que aprendas contribuye a mantener viva la cultura de los pueblos andinos.',
      icon: '🤲',
      svgPath: 'M0,0 L100,0 L100,25 C75,45 65,10 40,25 C20,35 10,15 0,20 Z',
      svgCircles: [{ cx: 88, cy: 28, r: 2.5 }, { cx: 25, cy: 32, r: 1.5 }],
    },
  ];

  ngOnInit(): void {
    document.documentElement.style.scrollBehavior = 'smooth';
    this.loadDictionary();
  }

  ngOnDestroy(): void {
    document.documentElement.style.scrollBehavior = 'auto';
  }

  @HostListener('window:resize')
  onResize(): void {
    this.isMobile = window.innerWidth < 768;
    this.isMobileLg = window.innerWidth < 1024;
  }

  // Header
  handleNavigate(sectionId: string): void {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  goToSection(sectionId: string): void {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    this.mobileMenuOpen = false;
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  // Traductor
  async handleTranslate(): Promise<void> {
    if (!this.text.trim()) return;

    this.loading = true;
    this.error = '';

    try {
      const direction = this.isEspanolToRuna ? 'es_kch' : 'kch_es';

      const response = await fetch(`${API_URL}/translate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: this.text, direction }),
      });

      const data = await response.json();

      this.translatedText = data.translation || data.translations;
      if (!data.translation) {
        this.error = data.detail || 'Error en traducción';
      }
    } catch {
      this.error = 'No se pudo conectar al servidor';
    } finally {
      this.loading = false;
    }
  }

  handleSwapLanguages(): void {
    this.isEspanolToRuna = !this.isEspanolToRuna;
    const tempText = this.text;
    this.text = this.translatedText;
    this.translatedText = tempText;
  }

  // Diccionario
  get palabrasFiltradas(): DiccionarioPalabra[] {
    const busqueda = (this.searchTerm || '').trim().toLowerCase();
    const filtradas = this.palabras.filter(
      (p) => {
        const cumpleBusqueda =
          !busqueda ||
          (p.source || '').toLowerCase().includes(busqueda) ||
          (p.target || '').toLowerCase().includes(busqueda);
        const cumpleLetra = this.letraSeleccionada
          ? (p.target || '').toLowerCase().startsWith(this.letraSeleccionada.toLowerCase())
          : true;
        return cumpleBusqueda && cumpleLetra;
      }
    );
    if (!busqueda) return filtradas;
    const score = (p: DiccionarioPalabra): number => {
      const source = (p.source || '').toLowerCase();
      const target = (p.target || '').toLowerCase();
      if (source === busqueda || target === busqueda) return 2;
      if (source.startsWith(busqueda) || target.startsWith(busqueda)) return 1;
      return 0;
    };
    return [...filtradas].sort((a, b) => score(b) - score(a));
  }

  get totalPaginas(): number {
    return Math.ceil(this.palabrasFiltradas.length / this.itemsPorPagina);
  }

  get itemsActuales(): DiccionarioPalabra[] {
    const ultimoIndice = this.paginaActual * this.itemsPorPagina;
    const primerIndice = ultimoIndice - this.itemsPorPagina;
    return this.palabrasFiltradas.slice(primerIndice, ultimoIndice);
  }

  irSiguiente(): void {
    if (this.paginaActual < this.totalPaginas) {
      this.paginaActual++;
    }
  }

  irAnterior(): void {
    if (this.paginaActual > 1) {
      this.paginaActual--;
    }
  }

  onSearchChange(value: string): void {
    this.searchTerm = value;
    this.paginaActual = 1;
  }

  toggleLetra(letra: string): void {
    this.letraSeleccionada = this.letraSeleccionada === letra ? null : letra;
    this.paginaActual = 1;
  }

  async handleCopy(id: number, text: string): Promise<void> {
    try {
      await this.copiarTexto(text);
      this.copiedId = id;
      setTimeout(() => (this.copiedId = null), 2000);
    } catch {
      console.error('Error al copiar');
    }
  }

  private async copiarTexto(texto: string): Promise<void> {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(texto);
      return;
    }
    const textarea = document.createElement('textarea');
    textarea.value = texto;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '0';
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(textarea);
    if (!ok) {
      throw new Error('No se pudo copiar el texto');
    }
  }

  private async loadDictionary(): Promise<void> {
    try {
      const url = this.searchTerm
        ? `${API_URL}/dictionary?search=${encodeURIComponent(this.searchTerm)}`
        : `${API_URL}/dictionary`;
      const response = await fetch(url);
      const data = await response.json();
      if (data.length > 0) {
        this.palabras = data.map((p: any, i: number) => ({
          ...p,
          color: COLORS[i % COLORS.length],
        }));
      }
    } catch {
      console.error('Error loading dictionary');
    }
  }
}
