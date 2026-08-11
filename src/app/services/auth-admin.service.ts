import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { JwtResponseI } from '../models/jwt-response';
import { Observable, BehaviorSubject } from 'rxjs';
import { ColegioI } from '../models/colegio';
import { DocenteI } from '../models/docente';
import { MateriaActivaI } from '../models/materiaActiva';
import { MateriaI } from '../models/materia';
import { CompetenciaI } from '../models/competencia';
import { AreaMateriaI } from '../models/areaMateria';
import { GradoI } from '../models/grado';
import { ActividadI } from '../models/actividad';
import { contenidoREAI } from '../models/contenidoREA';
import { AdminI } from '../models/admin';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { EstuadianteI } from '../models/estudiante';
import { isNullOrUndefined } from 'util';
import { getApiUrl } from './api-config';

@Injectable({
  providedIn: 'root'
})
export class AuthAdminService {
  AUTHD_SERVER: string = "http://localhost:3000";
  authAdmin = new BehaviorSubject(false);
  private token: string;
  private id_adminAuth: number;
  private nombre_usuarioAuth: string;
  private localStorageService;

  selectedMateriaActiva: MateriaActivaI;
  MateriasActivas: MateriaActivaI[];
  selectedContenidoREA: contenidoREAI;
  ContenidosREA: contenidoREAI[];
  selectedCompetencia: CompetenciaI;
  Competencias: CompetenciaI[];
  selectedAreaMateria: AreaMateriaI;
  AreasMaterias: AreaMateriaI[];
  selectedEstudiante: EstuadianteI;
  estudiantes: EstuadianteI[];
  selectedActividad: ActividadI;
  Actividads: ActividadI[];
  selectedDocente: DocenteI;
  Docentes: DocenteI[]; 
  selectedColegio: ColegioI;
  Colegios: ColegioI[];
  selectedMateria: MateriaI;
  Materias: MateriaI[];
  selectedGrado: GradoI;
  Grados: GradoI[];
  selectedAdmin: AdminI;
  Admin: AdminI[];

  IPServer:string;

  temp:any;

  constructor(private httpClient: HttpClient, private router: Router) {
    //this.localStorageService = sessionStorage;
    this.localStorageService = localStorage;

    this.selectedMateriaActiva = new MateriaActivaI;
    this.selectedContenidoREA = new contenidoREAI;
    this.selectedCompetencia = new CompetenciaI;
    this.selectedAreaMateria = new AreaMateriaI;
    this.selectedActividad = new ActividadI;
    this.selectedDocente = new DocenteI;
    this.selectedColegio = new ColegioI;
    this.selectedMateria = new MateriaI;
    this.selectedGrado = new GradoI;
  }


  //====================================================================================  IPSERVER

  saveIPServer(ipServer:string){
    this.localStorageService.setItem("IPSERVER", ipServer);
  }

  loadIPServer(): string {
    var IPServer = this.localStorageService.getItem("IPSERVER");
    return IPServer; 
  }

  pruebaIP(){
    return this.httpClient.get(`${getApiUrl()}/prueba`);
  }
  
  //====================================================================================  LOGIN

  //Servicio Verificacion de Login
  loginAdmin(login:any): Observable<JwtResponseI> {
    return this.httpClient.post<JwtResponseI>(`${getApiUrl()}/loginAdmin`, 
    login).pipe(tap(
      (res:JwtResponseI) => {
        if(res){
          //this.saveData(res.dataDocente.id_docente, res.dataDocente)
          //console.log('login res:', res);
          this.temp = res;
          if(this.temp.Estado != "Error Servidor" && this.temp.Estado != "Error Login"){
            this.saveSession(res.dataAdmin.id_admin, res.dataAdmin.accessToken, res.dataAdmin.expiresIn, res.dataAdmin.nombre_usuario);
          }
        }
      })
    );
  }

  //Servicio de Logout
  logout(): void{
    this.token = '';
    this.id_adminAuth = 0;
    this.nombre_usuarioAuth = '';
    localStorage.removeItem("ID_ADMIN");
    localStorage.removeItem("ACCESS_TOKEN");
    localStorage.removeItem("EXPIRES_IN");
    localStorage.removeItem("NOMBRE_USUARIO");
    //localStorage.clear();
  }

  //Guardar Informacion de inicio de Sesion
  saveSession(id_admin: number, token: string, expiresIn: string, nombre_usuario: string): void{
    this.localStorageService.setItem("ID_ADMIN", id_admin);
    this.localStorageService.setItem("ACCESS_TOKEN", token);
    this.localStorageService.setItem("EXPIRES_IN", expiresIn);
    this.localStorageService.setItem("NOMBRE_USUARIO", nombre_usuario);
    this.token = token;
    this.id_adminAuth = id_admin;
    this.nombre_usuarioAuth = nombre_usuario;
  }

  getToken(): string {
    this.token = localStorage.getItem("ACCESS_TOKEN");
    return this.token;
  }

  getIdAdmin(): number {
    var id_adminAuthString = this.localStorageService.getItem("ID_ADMIN");
    if(!isNullOrUndefined(id_adminAuthString)){
      //console.log('prueba',id_adminAuthString);
      return parseInt(id_adminAuthString);
    } else {
      return null;
    }
  }

  getNombreUsuario(): string {
    this.nombre_usuarioAuth = this.localStorageService.getItem("NOMBRE_USUARIO");
    return this.nombre_usuarioAuth;
  }

  isAuthenticated(): boolean {
    return (this.getToken() != null) ? true : false;
  };


  //====================================================================================  MATERIAACTIVA

  //Crear Materia Activa del profesor
  createSubjectActive(materiaActiva:MateriaActivaI){
    return this.httpClient.post(`${getApiUrl()}/createSubjectActive`, materiaActiva);
  }

  //Cragar Todas las Materias Activas
  loadAllSubjectActives(){
    return this.httpClient.get(`${getApiUrl()}/loadAllSubjectActives`);
  }

  //Eliminar una Actividad Activa
  deleteSubjectActive(materiaActiva:MateriaActivaI){
    return this.httpClient.post(`${getApiUrl()}/deleteSubjectActive`, materiaActiva);
  }


  //====================================================================================  MATERIA

  //Crear Materia Activa del profesor
  createMateria(materiaActiva:MateriaI){
    return this.httpClient.post(`${getApiUrl()}/createSubject`, materiaActiva);
  }

  //Cragar Todas las Materias Activas
  loadAllMaterias(){
    return this.httpClient.get(`${getApiUrl()}/loadAllSubjects`);
  }

  //Eliminar una Actividad Activa
  deleteMateria(infoID:any){
    return this.httpClient.post(`${getApiUrl()}/deleteSubject`, infoID);
  }


  //====================================================================================  DOCENTE

  //Servicio Crear Docente
  createDocente(docente:DocenteI){
    return this.httpClient.post(`${getApiUrl()}/createDocente`, docente);
  }

  //Buscar un Docente
  loadDocente(infoID:any){
    return this.httpClient.post(`${getApiUrl()}/loadDocente`, infoID);
  }

  //Cragar Todos los docentes
  loadAllDocentes(){
    return this.httpClient.get(`${getApiUrl()}/loadAllDocentes`);
  }

  //Eliminar un Docente
  deleteDocente(InfoID:any){
    return this.httpClient.post(`${getApiUrl()}/deleteDocente`, InfoID);
  }

  //Modificar datos Login del Docente en MongoDB 
  uploadInfoLoginDocente(info:any){
    return this.httpClient.post(`${getApiUrl()}/uploadInfoLoginDocente`, info);
  }

  //Modificar datos Presonales del Docente en MongoDB 
  uploadInfoPersonalDocente(info:any){
    return this.httpClient.post(`${getApiUrl()}/uploadInfoPersonalDocente`, info);
  }

  //Modificar Docente en MongoDB 
  uploadDocente(info:any){
    return this.httpClient.post(`${getApiUrl()}/uploadDocente`, info);
  }


  //====================================================================================  Estudiantes

  //Servicio Crear Estudiante
  createEstudiante(estudiante:EstuadianteI){
    return this.httpClient.post(`${getApiUrl()}/createEstudiante`, estudiante);
  }

  //Buscar un Estudiante
  loadEstudiante(info:any){
    return this.httpClient.post(`${getApiUrl()}/loadEstudiante`, info);
  }

  //Cargar Todos los Estudiantes
  loadAllEstudiantes(){
    return this.httpClient.get(`${getApiUrl()}/loadAllEstudiantes`);
  }

  //Eliminar un Estudiante
  deleteEstudiante(infoID:any){
    return this.httpClient.post(`${getApiUrl()}/deleteEstudiante`, infoID);
  }

  //Modificar Estudiante en MongoDB 
  uploadEstudiante(info:any){
    return this.httpClient.post(`${getApiUrl()}/uploadEstudiante`, info);
  }


  //====================================================================================  ContenidoREA

  //Servicio para crear el contenido en MongoDB
  createContentREA(contenidoREA:contenidoREAI){
    return this.httpClient.post(`${getApiUrl()}/createContentREA`, contenidoREA);
  }

  //Servicio para cambiar el estado de USO del contenido en Mongo
  uploadEstadoContentREA(data:any){
    return this.httpClient.post(`${getApiUrl()}/uploadEstadoContentREA`, data);
  }

  //Servicio para subir el contenido al Repositorio ***
  uploadFile(formData){
    return this.httpClient.post(`${getApiUrl()}/subir`, formData);
  }

  //Buscar un Contenido
  loadContentREA(data:any){
    return this.httpClient.post(`${getApiUrl()}/loadContentREA`, data);
  }

  //Servicio para llamar todos los contenidos en MongoDB
  allContent(){
      return this.httpClient.get(`${getApiUrl()}/loadAllcontents`);
  }
  newAllContents(){
    return this.httpClient.get(`${getApiUrl()}/newLoadContentREA`);
  }

  //Servicio para borrar el contenido de MongoDB
  deleteContentREA(contenidoREA: contenidoREAI){
    return this.httpClient.post(`${getApiUrl()}/deleteContentREA/`, contenidoREA)
  }


  //====================================================================================  Actividades

  //Servicio para crear la Actividad en MongoDB
  createActivity(actividad:ActividadI){
    return this.httpClient.post(`${getApiUrl()}/createActivity`, actividad);
  }

  //Servicio para llamar todas las ACtividades en MongoDB
  allActivities(){
      return this.httpClient.get(`${getApiUrl()}/loadAllActivities`);
  }

  //Servicio para modificar datos de la Actividad en MongoDB 
  uploadActivity(actividad: ActividadI){
      return this.httpClient.post(`${getApiUrl()}/uploadActivity`, actividad);
  }

  //Servicio para borrar la Actividad de MongoDB
  deleteActivity(actividad: ActividadI){
    return this.httpClient.post(`${getApiUrl()}/deleteActivity`, actividad)
  }


  //====================================================================================  COMPETENCIAS

  //Servicio para crear la Competencia en MongoDB
  createCompetencia(competencia:CompetenciaI){
    return this.httpClient.post(`${getApiUrl()}/createCompetencia`, competencia);
  }

  //Servicio para llamar todas las Competencias en Mongo
  allCompetencias() {
    return this.httpClient.get(`${getApiUrl()}/loadAllCompetencias`);
  }

  //Servicio para borrar la Competencia de MongoDB
  deleteCompetencia(info: any){
    return this.httpClient.post(`${getApiUrl()}/deleteCompetencia`, info)
  }


  //====================================================================================  AreaMateria

  //Servicio para crear la AreaMateria en MongoDB
  createAreaSubject(areaMateria:AreaMateriaI){
    return this.httpClient.post(`${getApiUrl()}/createAreaSubject`, areaMateria);
  }

  //Servicio para llamar todas las AreaMaterias en Mongo
  loadAllAreaSubjects() {
    return this.httpClient.get(`${getApiUrl()}/loadAllAreaSubjects`);
  }

  //Servicio para borrar la AreaMateria de MongoDB
  deleteAreaSubject(info: any){
    return this.httpClient.post(`${getApiUrl()}/deleteAreaSubject`, info)
  }


  //====================================================================================  COLEGIO

  //Servicio para crear colegio
  createColegio(newColegio:ColegioI){
    return this.httpClient.post(`${getApiUrl()}/createSchool`, newColegio);
  }

  //Servicio para obtener todos los colegio
  loadAllColegios(){
    return this.httpClient.get(`${getApiUrl()}/loadAllSchools`);
  }

  //Servicio para obtener la informacion de un colegio
  loadColegio(infoColegio:any){
    return this.httpClient.post(`${getApiUrl()}/loadSchool`, infoColegio);
  }

  //Servicio para modificar datos del colegio en MongoDB 
  uploadSchool(infoColegio: any){
    return this.httpClient.post(`${getApiUrl()}/uploadSchool`, infoColegio);
  }


  //====================================================================================  GRADOS

  //Servicio para crear un grado en Mongo 
  createGrade(grado:GradoI){
    return this.httpClient.post(`${getApiUrl()}/createGrade`, grado);
  }
  
  //Servicio para llamar todos los grados
  allGrade() {
    return this.httpClient.get(`${getApiUrl()}/loadAllGrades`);
  }
  newAllGrades(){
    return this.httpClient.get(`${getApiUrl()}/newLoadGrades`);
  }

  //Servicio para modificar datos del colegio en MongoDB 
  deleteGrade(infoID: any){
    return this.httpClient.post(`${getApiUrl()}/deleteGrade`, infoID);
  }


  //------------------------------------------------------------------------------------ Servicions de Ayuda

  //Servicio para llamar todas las materias
  allSubject() {
    return this.httpClient.get(`${getApiUrl()}/loadAllSubjects`);
  }
  newAllSubjects(){
    return this.httpClient.get(`${getApiUrl()}/newLoadSubjects`);
  }

  //Servicio para llamar todos los tipos de Contenidos
  allType() {
    return this.httpClient.get(`${getApiUrl()}/loadAllTypes`);
  }
  newAllTypes(){
    return this.httpClient.get(`${getApiUrl()}/newLoadTypes`);
  }

  //Servicio para cambiar contraseña de Administrador en MongoDB 
  uploadInfoLoginAdmin(infoC: any){
    return this.httpClient.post(`${getApiUrl()}/uploadInfoLoginAdmin`, infoC);
  }
}
