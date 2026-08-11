import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { JwtResponseI } from '../models/jwt-response';
import { tap } from 'rxjs/operators';
import { Observable, BehaviorSubject } from 'rxjs';
import { ActividadI } from '../models/actividad';
import { Review } from '../models/review';
import { getApiUrl } from './api-config';


@Injectable()
export class ActividadService {
  private localStorageService;

  selectedActividad: ActividadI;  
  actividades: ActividadI[];  
  AUTHD_SERVER: string = "http://localhost:3000";
  constructor(private httpClient: HttpClient) {
    //this.localStorageService = sessionStorage;
    this.localStorageService = localStorage;
    this.selectedActividad = new ActividadI;
  }

  //Servicio para crear la Actividad en MongoDB
  createActivity(actividad:ActividadI){
    return this.httpClient.post(`${getApiUrl()}/createActivity`, actividad);
  }

  //Servicio llamar una Actividad en MongoDB
  loadActivity(id:any){
    return this.httpClient.post(`${getApiUrl()}/loadActivity`, id);
  }

  //Servicio para llamar todas las ACtividades en MongoDB
  allActivities(){
      return this.httpClient.get(`${getApiUrl()}/loadAllActivities`);
  }

  //Servicio para modificar datos de la Actividad en MongoDB 
  uploadActivity(actividad: ActividadI){
      return this.httpClient.post(`${getApiUrl()}/uploadActivity`, actividad);
  }

  //Servicio para modificar Secciones de la Actividad en MongoDB 
  uploadSectionsActivity(infoSections: any){
    return this.httpClient.post(`${getApiUrl()}/uploadSectionsActivity`, infoSections);
}

  //Servicio para borrar la Actividad de MongoDB
  deleteActivity(actividad: ActividadI){
    return this.httpClient.post(`${getApiUrl()}/deleteActivity`, actividad)
  }

  //Servicio para llamar todas las Competencias en Mongo
  allCompetencias() {
    return this.httpClient.get(`${getApiUrl()}/loadAllCompetencias`);
  }

  //Servicio para llamar todos los Docentes en Mongo
  allDocente() {
    return this.httpClient.get(`${getApiUrl()}/loadAllDocentes`);
  }

  loadReviews(id_CREA){
    return this.httpClient.get<Review[]>(`${getApiUrl()}/loadCalificaciones/`+id_CREA)
  }

  loadComments(id_CREA){
    return this.httpClient.get<Comment[]>(`${getApiUrl()}/loadComentarios/`+id_CREA)
  }

}
