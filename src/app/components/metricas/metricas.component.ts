import { AuthDService } from '../../services/auth-d.service';
import { ActividadService } from '../../services/actividad.service';
import { ActividadI } from '../../models/actividad';
import { ActividadVisualizaI } from '../../models/actividadVisualizar';
import { EstuadianteI } from '../../models/estudiante';
import { EstuadianteVisualizarI } from '../../models/estudianteVisualizar';
import { CompetenciaI } from '../../models/competencia';
import { MateriaI } from '../../models/materia';
import { TipoContenidoI } from '../../models/tipoContenido';
import { GradoI } from '../../models/grado';
import { EventoI } from '../../models/evento';
import { MetricaI } from '../../models/metrica';
import { MetricaVisualizarI } from '../../models/metricaVisualizar';
import { MetricaActividadI } from '../../models/metricaActividad';
import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { Review } from '../../models/review';
import { ChartDataSets, ChartOptions } from 'chart.js';
import { Label, Color } from 'ng2-charts';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { faCoffee, faThumbtack, faUniversity } from '@fortawesome/free-solid-svg-icons';
@Component({
  selector: 'app-metricas',
  templateUrl: './metricas.component.html',
  styleUrls: ['./metricas.component.css']
})
export class MetricasComponent implements OnInit {
  faCoffee = faUniversity;
  public actionChartData: ChartDataSets[] = [
    { data: [0, 0, 0, 0] },

  ];
  public notasChartData: ChartDataSets[] = [
    { data: [0, 0, 0] },

  ];
  public notasEstudiantesChartData: ChartDataSets[] = [
    { data: [0, 0, 0] },

  ];

  public progresoActividadChartData: ChartDataSets[] = [
    { data: [0, 0] },

  ];
  public actionChartLabels: Label[] = ['Vieron Contenido', 'Hicieron el quiz', 'Revisaron el Taller', 'Hicieron la Evaluación'];
  public notasChartLabels: Label[] = ['Promedio Quiz', 'Promedio Evaluación', 'Promedio Final'];
  public notasEstudiantesChartLabels: Label[] = ['Nota Quiz', 'Nota Evaluación', 'Nota Final'];
  public progresoActividadChartLabels: Label[] = ['Progreso Actividad', ''];

  public actionChartOptions: ChartOptions = {
    responsive: true,
    legend: {
      display: false
    },
    plugins: {
      datalabels: {
        anchor: 'end',
        align: 'end',
        font: {
          weight: 'bold'
        },
        formatter: (value, context) => {
          return value; //muestra el valor estatico en el grafico
        },
      },
    },
  };


  public progresoActividadOptions: ChartOptions = {
    cutoutPercentage: 70,
    responsive: true,
  };

  public notasChartOptions: ChartOptions = {
    responsive: true,
    legend: {
      display: false
    },
    scales: {

      yAxes: [{
        ticks: {
          beginAtZero: true,
          max: 6,
          stepSize: 1
        }
      }]


    },
    plugins: {
      datalabels: {
        anchor: 'end',
        align: 'end',
        font: {
          weight: 'bold'
        },
        formatter: (value, context) => {
          return value; //muestra el valor estatico en el grafico
        },
      },
    },
  };

  public lineChartColors: Color[] = [
    {
      backgroundColor: [
        
        'rgb(255,140,0)',
        'rgb(255,140,0)',
        'rgb(255,140,0)',
        'rgb(255,140,0)',
      ]
    }
  ];
  public actionChartColors: Color[] = [
    {
      backgroundColor: [
        'rgb(54, 162, 235)',
        'rgb(54, 162, 235)',
        'rgb(54, 162, 235)',
        'rgb(54, 162, 235)',
      ]
    }
  ];

  public lineChartLegend = true;
  public lineChartType = 'doughnut';
  public notasChartType = 'bar';
  public progresoActividadChartType = 'doughnut';
  public lineChartPlugins = [ChartDataLabels];


  actividades: ActividadI[];
  estudiantes: EstuadianteI[];
  materias: MateriaI[];
  grados: GradoI[];
  eventos: EventoI[];
  metricas: MetricaI[];
  metrica: MetricaI;
  metricasVisualizar: MetricaVisualizarI[];
  competencias: CompetenciaI[];
  tipoContenidos: TipoContenidoI[];
  actividadVisualizar: ActividadVisualizaI[];
  estuadianteVisualizar: EstuadianteVisualizarI[];
  actividadToSave: ActividadI;
  metricaToSave: MetricaI;
  metricaVisualizarToSave: MetricaVisualizarI;
  metricasActividad: MetricaActividadI;
  options: any;

  id_docenteAuth: number;
  nombre_docenteAuth: string;
  contInicio: number;
  contContenido: number;
  contQuiz: number;
  contTaller: number;
  contEvaluacion: number;
  contNotaQuiz: number;
  contNotaEvaluacion: number;
  contNotaFinal: number;
  divisorCont: number;
  notaA1: number; notaA2: number; notaA3: number; notaEA1: number; notaEA2: number; notaEA3: number;
  bar20: boolean; bar40: boolean; bar60: boolean; bar80: boolean; bar100: boolean;
  reviews: Review[]
  comments: Comment[];
  constructor(private AuthDService: AuthDService, private ActividadService: ActividadService, private router: Router) { }

  hasAnswers(answers: any): boolean {
    if (answers == null) return false;
    if (Array.isArray(answers)) return answers.length > 0;
    if (typeof answers === 'object') return Object.keys(answers).length > 0;
    return false;
  }

  extractAnswerValue(item: any): string {
    if (item == null) return '';
    if (typeof item === 'string') {
      const t = item.trim();
      if (/^[A-D]$/i.test(t)) return t.toUpperCase();
      try {
        const obj = JSON.parse(t);
        if (obj && typeof obj === 'object') {
          const vals = Object.values(obj);
          if (vals.length === 1) return this.extractAnswerValue(vals[0]);
        }
      } catch (e) { }
      return t.toUpperCase();
    }
    if (typeof item === 'object') {
      const vals = Object.values(item);
      if (vals.length === 1) return this.extractAnswerValue(vals[0]);
      return String(item).toUpperCase();
    }
    return String(item).toUpperCase();
  }

  normalizeAnswers(answers: any): string[] {
    const out: string[] = [];
    const push = (v: any) => {
      const s = this.extractAnswerValue(v);
      if (s) out.push(s);
    };
    if (answers == null) return out;

    if (typeof answers === 'string') {
      const t = answers.trim();
      if (t.startsWith('{')) {
        try {
          const parsed = JSON.parse(t);
          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            Object.values(parsed).forEach(v => push(v));
            return out;
          }
        } catch (e) { }
      }
      if (t.startsWith('"')) {
        try { push(JSON.parse(t)); return out; } catch (e) { }
      }
      push(t);
      return out;
    }

    if (typeof answers === 'object' && !Array.isArray(answers)) {
      Object.values(answers).forEach(v => push(v));
      return out;
    }

    if (Array.isArray(answers)) {
      for (const item of answers) {
        if (item == null) continue;
        if (typeof item === 'string') {
          const t = item.trim();
          if (t.startsWith('{')) {
            try {
              const parsed = JSON.parse(t);
              if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
                Object.values(parsed).forEach(v => push(v));
                continue;
              }
            } catch (e) { }
          }
          if (t.startsWith('"')) {
            try { push(JSON.parse(t)); continue; } catch (e) { }
          }
          push(t);
        } else if (typeof item === 'object') {
          Object.values(item).forEach(v => push(v));
        } else {
          push(item);
        }
      }
    }
    return out;
  }

  normalizeLetter(value: any): string {
    if (value == null) return '';
    return String(value).trim().toUpperCase();
  }

  correctToLetter(value: any, options: string[]): string {
    const s = String(value).trim();
    if (/^[A-D]$/i.test(s)) return s.toUpperCase();
    if (/^\d+$/.test(s)) {
      const idx = Number(s) - 1;
      return idx >= 0 && idx < 4 ? 'ABCD'[idx] : s;
    }
    const idx = (options || []).findIndex(o => String(o).trim().toUpperCase() === s.toUpperCase());
    return idx >= 0 && idx < 4 ? 'ABCD'[idx] : s.toUpperCase();
  }

  matchesAnswer(studentAnswer: any, correctValue: any, options: string[]): boolean {
    const a = this.correctToLetter(studentAnswer, options);
    const c = this.correctToLetter(correctValue, options);
    if (a && c && a === c) return true;
    return String(studentAnswer) === String(correctValue);
  }

  quizzCountOf(act: any): number {
    let n = 0;
    while (act && act['Q' + (n + 1)] != null && act['Q' + (n + 1)] !== '') n++;
    return n;
  }

  examCountOf(act: any): number {
    return (act && Array.isArray(act.questions)) ? act.questions.length : 0;
  }

  ngOnInit() {
    window.scrollTo(0, 0);
    this.comprobacionLogin();
    this.id_docenteAuth = this.AuthDService.getIdDocente();
    this.nombre_docenteAuth = this.AuthDService.getnombreApellidoDocente();

    this.bar20 = false;
    this.bar40 = false;
    this.bar60 = false;
    this.bar80 = false;
    this.bar100 = false;

    this.contInicio = 0;
    this.contContenido = 0;
    this.contQuiz = 0;
    this.contTaller = 0;
    this.contEvaluacion = 0;
    this.contNotaQuiz = 0;
    this.contNotaEvaluacion = 0;
    this.contNotaFinal = 0;


    this.metricasActividad = {
      id_metrica: 0, id_actividad: 0, nota_quiz: 0, nota_evaluacion: 0,
      nota_final: 0, inicio: 0, contenido: 0, quiz: 0, taller: 0, evaluacion: 0
    };
    this.options = [
      { valor: 1, opcion: "SI vieron el Contenido" }, { valor: 5, opcion: "NO vieron el Contenido" },
      { valor: 2, opcion: "SI hicieron el Quiz" }, { valor: 6, opcion: "NO hicieron el Quiz" },
      { valor: 3, opcion: "SI revisaron el Taller" }, { valor: 7, opcion: "NO revisaron el Taller" },
      { valor: 4, opcion: "SI hicieron la Evaluacion" }, { valor: 8, opcion: "NO hicieron la Evaluacion" }
    ];
    this.metricaVisualizarToSave = new MetricaVisualizarI;

    this.getOptions();
    this.getActividades();

  }
  cards: { titulo: string; descripcion: string, color: string }[] = [];
  getcardsInfo(): void {
    this.cards = [{ titulo: this.metricaVisualizarToSave.inicio, descripcion: "¿Inició la Actividad?", color: this.metricaVisualizarToSave.inicio.toUpperCase() === "SI" ? 'bg-success' : 'bg-warning' }
      , { titulo: this.metricaVisualizarToSave.contenido, descripcion: "¿Vio el Contenido?", color: this.metricaVisualizarToSave.contenido.toUpperCase() === "SI" ? 'bg-success' : 'bg-warning' }
      , { titulo: this.metricaVisualizarToSave.count_contenido.toString(), descripcion: "# Visualizaciones", color: this.metricaVisualizarToSave.count_contenido === 0 ? 'bg-warning' : 'bg-success' }
      , { titulo: this.metricaVisualizarToSave.quiz, descripcion: "¿Hizo el Quiz?", color: this.metricaVisualizarToSave.quiz.toUpperCase() === "SI" ? 'bg-success' : 'bg-warning' }
      , { titulo: this.metricaVisualizarToSave.taller, descripcion: "¿Revisó el Taller?", color: this.metricaVisualizarToSave.taller.toUpperCase() === "SI" ? 'bg-success' : 'bg-warning' }
      , { titulo: this.metricaVisualizarToSave.evaluacion, descripcion: "¿Hizo la Evaluación?", color: this.metricaVisualizarToSave.evaluacion.toUpperCase() === "SI" ? 'bg-success' : 'bg-warning' }
    ]
    //dataset notas estudiantes individual
    this.notasEstudiantesChartData = [{ data: [this.metricaVisualizarToSave.nota_quiz, this.metricaVisualizarToSave.nota_evaluacion, this.metricaVisualizarToSave.nota_final], barPercentage: 0.65 }];
  }



  getOptions() {
    this.AuthDService.allSubject().subscribe(res => {
      this.materias = res as MateriaI[];
    });
    this.AuthDService.allGrade().subscribe(res => {
      this.grados = res as GradoI[];
    });
    this.ActividadService.allCompetencias().subscribe(res => {
      this.competencias = res as CompetenciaI[];
    });
  }

  //consultar todos las Actividades y verificar el nombre de la materia, competencia y profesor con sus respectivos ID´s
  getActividades() {
    /** EN ESTE METODO SE DEBE SETAER LA INFORMACIÓN DE CALIFIACIONES DE CADA VIDEO*/
    this.ActividadService.allCompetencias().subscribe(res => {
      this.competencias = res as CompetenciaI[];

      this.ActividadService.allActivities().subscribe(res => {
        //console.log(res);
        this.ActividadService.actividades = res as ActividadI[];
        this.actividadVisualizar = res as ActividadVisualizaI[];
        //console.log(this.ActividadService.actividades.length);

        for (let i = 0; i < this.ActividadService.actividades.length; i++) {
          if (this.ActividadService.actividades[i].id_docente == this.id_docenteAuth) {
            for (let n = 0; n < this.competencias.length; n++) {
              if (this.ActividadService.actividades[i].id_competencia == this.competencias[n].id_competencia) {
                this.actividadVisualizar[i].competencia = this.competencias[n].nombre_competencia;
              }
            }
            for (let p = 0; p < this.materias.length; p++) {
              if (this.ActividadService.actividades[i].id_materia == this.materias[p].id_materia) {
                this.actividadVisualizar[i].materia = this.materias[p].nombre_materia;
              }
            }
            this.actividadVisualizar[i].docente = this.nombre_docenteAuth;
          }
        }
        //console.log("actividades visualizar:", this.actividadVisualizar)
      });
    });
  }

  porcentajenuevo: number = 0;
  getAvanceEstudianteModal(metricaEstudiante) {

    this.saveDataMetricaVisualizar(metricaEstudiante);

    this.porcentajenuevo = 0;

    if (metricaEstudiante.check_inicio == 1) {

      this.porcentajenuevo += 20;
    }
    if (metricaEstudiante.check_contenido == 1) {

      this.porcentajenuevo += 20;
    }
    if (metricaEstudiante.check_quiz == 1) {

      this.porcentajenuevo += 20;
    }
    if (metricaEstudiante.check_taller == 1) {

      this.porcentajenuevo += 20;
    }
    if (metricaEstudiante.check_evaluacion == 1) {

      this.porcentajenuevo += 20;
    }

    this.progresoActividadChartData = [
      { data: [this.porcentajenuevo, 100 - this.porcentajenuevo] },

    ];
    this.getcardsInfo();
  }

  //Imprimir Metricas de la Actividad seleccionanda en el Modal 
  getActividadinModal(actividad: ActividadI) {
    this.loadReviews(actividad);
    this.loadComments(actividad);
    this.ActividadService.selectedActividad = actividad;
    this.saveDataActivity(actividad);
    this.metricasActividad = new MetricaActividadI;
    this.metricas = new Array;
    this.metricasVisualizar = new Array;

    this.contInicio = 0;
    this.contContenido = 0;
    this.contQuiz = 0;
    this.contTaller = 0;
    this.contEvaluacion = 0;
    this.contNotaQuiz = 0;
    this.contNotaEvaluacion = 0;
    this.contNotaFinal = 0;
    this.divisorCont = 0;

    this.metricasActividad.id_metrica = this.actividadToSave.id_actividad;
    this.metricasActividad.id_actividad = this.actividadToSave.id_actividad;

    this.AuthDService.loadAllEstudiantes().subscribe(res => {
      this.estudiantes = res as EstuadianteI[];
      const idsEstudiantes = new Set(this.estudiantes.map(s => s.id_estudiante));

      this.AuthDService.loadAllEvento().subscribe(res => {
        this.eventos = res as EventoI[];

        if (this.eventos.length) {
          const qCount = this.quizzCountOf(this.actividadToSave);
          const examCount = this.examCountOf(this.actividadToSave);
          const estudiantesEventos = new Map<number, any>();
          for (let n = 0; n < this.eventos.length; n++) {
            const ev = this.eventos[n];
            if (ev.oculto == 1) continue;
            if (ev.id_actividad != this.actividadToSave.id_actividad) continue;
            const key = ev.id_estudiante;
            if (key == null) continue;
            if (!idsEstudiantes.has(key)) continue;
            if (!estudiantesEventos.has(key)) {
              estudiantesEventos.set(key, {
                inicio: 0, video: 0, answer: 0, download: 0, fin: 0,
                count_video: 0,
                check_a1: '', check_a2: '', check_a3: '',
                answers: null,
                lens: new Set<number>()
              });
            }
            const entry = estudiantesEventos.get(key);
            const flag = (v) => (v === 1 || v === '1' || v === true) ? 1 : 0;
            entry.inicio = Math.max(entry.inicio, flag(ev.check_inicio));
            entry.video = Math.max(entry.video, flag(ev.check_video));
            entry.answer = Math.max(entry.answer, flag(ev.check_answer));
            entry.download = Math.max(entry.download, flag(ev.check_download));
            entry.fin = Math.max(entry.fin, flag(ev.check_fin));
            entry.count_video = Math.max(entry.count_video, Number(ev.count_video) || 0);
            if (flag(ev.check_answer) === 1) {
              entry.check_a1 = ev.check_a1 || '';
              entry.check_a2 = ev.check_a2 || '';
              entry.check_a3 = ev.check_a3 || '';
            }
            const lenAnswers = this.normalizeAnswers(ev.answers).length;
            if (lenAnswers > 0) {
              entry.lens.add(lenAnswers);
              if (!entry.answers || lenAnswers >= this.normalizeAnswers(entry.answers).length) {
                entry.answers = ev.answers;
              }
            }
          }

          this.divisorCont = estudiantesEventos.size || 1;

          const entries = Array.from(estudiantesEventos.entries());
          for (let idx = 0; idx < entries.length; idx++) {
            const estudianteId = entries[idx][0];
            const entry = entries[idx][1];

            var check_quizTemp = (entry.answer === 1 || entry.lens.has(qCount)) ? 1 : 0;
            var check_evaluacionTemp = (entry.fin === 1 || entry.lens.has(examCount)) ? 1 : 0;

            this.contInicio = this.contInicio + entry.inicio;
            this.contContenido = this.contContenido + entry.video;
            this.contQuiz = this.contQuiz + check_quizTemp;
            this.contTaller = this.contTaller + entry.download;
            if (check_evaluacionTemp === 1) {
              this.contEvaluacion = this.contEvaluacion + 1;
            }

            this.notaA1 = 0; this.notaA2 = 0; this.notaA3 = 0; this.notaEA1 = 0;

            const quizOptions = [this.actividadToSave.A11, this.actividadToSave.A12, this.actividadToSave.A13, this.actividadToSave.A14];
            if (this.matchesAnswer(entry.check_a1, this.actividadToSave.CA1, quizOptions)) this.notaA1 = 5;
            if (this.matchesAnswer(entry.check_a2, this.actividadToSave.CA2, quizOptions)) this.notaA2 = 5;
            if (this.matchesAnswer(entry.check_a3, this.actividadToSave.CA3, quizOptions)) this.notaA3 = 5;

            if (this.hasAnswers(entry.answers)) {
              const examAnswers = this.normalizeAnswers(entry.answers);
              const questions = this.actividadToSave.questions || [];
              for (let i = 0; i < Math.min(examAnswers.length, questions.length); i++) {
                if (this.normalizeLetter(examAnswers[i]) === this.normalizeLetter(questions[i] && questions[i].correct)) {
                  this.notaEA1 = this.notaEA1 + 5;
                }
              }
            }

            var nota_quizTemp = parseFloat(((this.notaA1 + this.notaA2 + this.notaA3) / 3).toFixed(2));
            var cantPreguntas = (this.actividadToSave.questions && this.actividadToSave.questions.length) || 1;
            var nota_evaluacionTemp = parseFloat(((this.notaEA1) / cantPreguntas).toFixed(2));
            var nota_finalTemp = parseFloat(((nota_quizTemp + nota_evaluacionTemp) / 2).toFixed(2));
            this.contNotaQuiz = this.contNotaQuiz + nota_quizTemp;
            this.contNotaEvaluacion = this.contNotaEvaluacion + nota_evaluacionTemp;
            this.contNotaFinal = this.contNotaFinal + nota_finalTemp;

            this.metricas.push({
              id_metrica: estudianteId, id_evento: estudianteId,
              id_actividad: this.actividadToSave.id_actividad, id_estudiante: estudianteId,
              check_inicio: entry.inicio, check_contenido: entry.video, count_contenido: entry.count_video,
              check_quiz: check_quizTemp, check_evaluacion: check_evaluacionTemp, check_taller: entry.download,
              nota_quiz: nota_quizTemp, nota_evaluacion: nota_evaluacionTemp, nota_final: nota_finalTemp
            });
          }

          //Ingresar datos de los contadores a la Metricas de la Actividade
          this.metricasActividad.nota_quiz = parseFloat((this.contNotaQuiz / this.divisorCont).toFixed(2));
          this.metricasActividad.nota_evaluacion = parseFloat((this.contNotaEvaluacion / this.divisorCont).toFixed(2));
          this.metricasActividad.nota_final = parseFloat((this.contNotaFinal / this.divisorCont).toFixed(2));
          this.metricasActividad.inicio = this.contInicio;
          this.metricasActividad.contenido = this.contContenido;
          this.metricasActividad.quiz = this.contQuiz;
          this.metricasActividad.taller = this.contTaller;
          this.metricasActividad.evaluacion = this.contEvaluacion;
          this.actionChartData = [
            { data: [this.contContenido, this.contQuiz, this.contTaller, this.contEvaluacion], label: "" },

          ];
          const maxBar = Math.max(this.contContenido, this.contQuiz, this.contTaller, this.contEvaluacion);
          let maxY = 5;
          while (maxY <= maxBar) {
            maxY += 2;
          }
          this.actionChartOptions = Object.assign({}, this.actionChartOptions, {
            scales: {
              yAxes: [{
                ticks: {
                  beginAtZero: true,
                  max: maxY,
                  precision: 0
                }
              }]
            }
          });
          this.notasChartData = [
            { data: [this.metricasActividad.nota_quiz, this.metricasActividad.nota_evaluacion, this.metricasActividad.nota_final], label: "", barPercentage: 0.65 },

          ];
          //console.log('metricasActividad', this.metricasActividad);
          //console.log('metricas', this.metricas);

          //Creacion Metricas para Visualizar
          for (let y = 0; y < this.metricas.length; y++) {

            var nombre_estudianteTemp = "";
            for (let m = 0; m < this.estudiantes.length; m++) {
              if (this.metricas[y].id_estudiante == this.estudiantes[m].id_estudiante) {
                nombre_estudianteTemp = this.estudiantes[m].nombre_estudiante + " " + this.estudiantes[m].apellido_estudiante;
              }
            }

            var accionInicio = "No";
            var accionContenido = "No";
            var accionTaller = "No";
            var accionQuiz = "No";
            var accionEvaluacion = "No"

            if (this.metricas[y].check_inicio == 1) {
              accionInicio = "Si";
            }
            if (this.metricas[y].check_contenido == 1) {
              accionContenido = "Si";
            }
            if (this.metricas[y].check_quiz == 1) {
              accionQuiz = "Si";
            }
            if (this.metricas[y].check_taller == 1) {
              accionTaller = "Si";
            }
            if (this.metricas[y].check_evaluacion == 1) {
              accionEvaluacion = "Si";
            }

            this.metricasVisualizar.push({
              id_metrica: this.metricas[y].id_evento, id_evento: this.metricas[y].id_evento,
              id_actividad: this.metricas[y].id_actividad, id_estudiante: this.metricas[y].id_estudiante,
              check_inicio: this.metricas[y].check_inicio, check_contenido: this.metricas[y].check_contenido, count_contenido: this.metricas[y].count_contenido,
              check_quiz: this.metricas[y].check_quiz, check_evaluacion: this.metricas[y].check_evaluacion, check_taller: this.metricas[y].check_taller,
              nota_quiz: this.metricas[y].nota_quiz, nota_evaluacion: this.metricas[y].nota_evaluacion, nota_final: this.metricas[y].nota_final, actividad: this.actividadToSave.titulo_actividad,
              estudiante: nombre_estudianteTemp, inicio: accionInicio, contenido: accionContenido, quiz: accionQuiz, taller: accionTaller, evaluacion: accionEvaluacion
            });

          }
          //console.log('metricasVisualizar', this.metricasVisualizar);
        }
      });
    });
  }

  reiniciarActividad() {
    const id_docente = this.AuthDService.getIdDocente();
    const actividad = this.actividadToSave;
    if (!actividad || !actividad.id_actividad) {
      alert('No hay actividad seleccionada para reiniciar.');
      return;
    }
    if (!id_docente) {
      alert('Debe iniciar sesión para reiniciar una actividad.');
      return;
    }
    const id_estudiantes: number[] = Array.from(
      new Set(
        this.eventos
          .filter(ev => ev.oculto != 1 && ev.id_actividad == actividad.id_actividad && ev.id_estudiante != null)
          .map(ev => ev.id_estudiante)
      )
    );
    this.AuthDService.reiniciarEvento({
      id_docente,
      id_actividad: actividad.id_actividad,
      id_estudiantes
    }).subscribe((res: any) => {
      const ok = res && (res.ok === true || res.message === 'ok' || res.actualizados !== undefined);
      if (ok) {
        alert('Actividad reiniciada. Los estudiantes deberán realizarla nuevamente.');
        this.resetPage();
      } else {
        alert('No se pudo reiniciar la actividad. Intente de nuevo.');
      }
    }, error => {
      console.error('Error al reiniciar actividad:', error);
      alert('Error al reiniciar la actividad. Verifique que el servidor tenga la ruta /reiniciarEvento.');
    });
  }

  //Almacenar info temporal de una Actividad
  saveDataActivity(actividadhtml) {
    this.actividadToSave = actividadhtml;
    //console.log("actividad guardada:", this.actividadToSave);
  }
  //Almacenar info temporal de una Actividad
  saveDataMetrica(metricahtml) {
    this.metricaToSave = metricahtml;
    //console.log("actividad guardada:", this.actividadToSave);
  }
  //Almacenar info temporal de una Actividad
  saveDataMetricaVisualizar(metricavisualizarhtml) {
    this.metricaVisualizarToSave = metricavisualizarhtml;
    //console.log("actividad guardada:", this.actividadToSave);
  }

  resetPage() {
    window.location.reload();
  }

  comprobacionLogin() {
    if (this.AuthDService.getIdDocente()) {
      return true;
    } else {
      this.router.navigate(['/login']);
      return false;
    }
  }

  loadReviews(actividad) {
    this.ActividadService.loadReviews(actividad.id_contenidoREA).subscribe(res => {
      this.reviews = res;
    }, error => {
      console.log(error)
    })
  }

  loadComments(actividad) {
    this.ActividadService.loadComments(actividad.id_contenidoREA).subscribe(res => {
      this.comments = res;
    }, error => {
      console.log(error)
    })
  }

}
