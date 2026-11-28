// RUTAS
import { app_routing } from "./app.routes";

//Componentes

import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { JwtInterceptor } from './services/jwt-interceptor';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatStepperModule } from '@angular/material/stepper';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import {MatNativeDateModule} from '@angular/material';
import { MatProgressBarModule } from '@angular/material/progress-bar';

import {MatIconModule} from '@angular/material/icon';
import {MatFormFieldModule} from '@angular/material/form-field';
import {platformBrowserDynamic} from '@angular/platform-browser-dynamic';


import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { InicioProfesoresComponent } from './components/inicio-profesores/inicio-profesores.component';
import { CrearActividadComponent } from './components/crear-actividad/crear-actividad.component';
import { BorrarActividadComponent } from './components/borrar-actividad/borrar-actividad.component';
import { ModificarActividadComponent } from './components/modificar-actividad/modificar-actividad.component';
import { SubirContenidoComponent } from './components/subir-contenido/subir-contenido.component';
import { BorrarContenidoComponent } from './components/borrar-contenido/borrar-contenido.component';
import { from } from 'rxjs';
import { BusquedaComponent } from './components/busqueda/busqueda.component';
import { LoginComponent } from "./components/login/login.component"
import { AuthDService } from './services/auth-d.service';
import { ContentREAService } from './services/content-rea.service';
import { CommonModule } from '@angular/common';
import { FilterContentPipe } from './pipes/filter-content.pipe';
import { FilterCompetenciaPipe } from './pipes/filter-competencia.pipe';
import { FilterActividadPipe } from './pipes/filter-actividad.pipe';
import { ActividadService } from './services/actividad.service';
import { FilterContentDeletePipe } from './pipes/filter-content-delete.pipe';
import { RegistroUsuarioComponent } from './components/registro-usuario/registro-usuario.component';
import { InfromacionDocenteComponent } from './components/infromacion-docente/infromacion-docente.component';
import { AdministrarDocenteComponent } from './components/administrar-docente/administrar-docente.component';
import { FilterTableMateriaDocentePipe } from './pipes/filter-table-materia-docente.pipe';
import { FilterActividadDeletePipe } from './pipes/filter-actividad-delete.pipe';

import { InicioAdminComponent } from './components/Admin/inicio-admin/inicio-admin.component';
import { HeaderAdminComponent } from './components/Admin/header-admin/header-admin.component';
import { GestionarCompetenciasAdminComponent } from './components/Admin/gestionar-competencias-admin/gestionar-competencias-admin.component';
import { FilterCompetenciaAdminPipe } from './pipes/filter-competencia-admin.pipe';
import { GestionarUsuariosAdminComponent } from './components/Admin/gestionar-usuarios-admin/gestionar-usuarios-admin.component';
import { FilterDocenteAdminPipe } from './pipes/filter-docente-admin.pipe';
import { FilterEstudiantesAdminPipe } from './pipes/filter-estudiantes-admin.pipe';
import { GestionarColegioAdminComponent } from './components/Admin/gestionar-colegio-admin/gestionar-colegio-admin.component';
import { BusquedaVisitanteComponent } from './components/Visitante/busqueda-visitante/busqueda-visitante.component';
import { HeaderVisitanteComponent } from './components/Visitante/header-visitante/header-visitante.component';
import { FilterColegioAdminPipe } from './pipes/filter-colegio-admin.pipe';
import { FilterMateriaactivaAdminPipe } from './pipes/filter-materiaactiva-admin.pipe';
import { DudasComponent } from './components/dudas/dudas.component';
import { FilterDudaPipe } from './pipes/filter-duda.pipe';
import { MetricasComponent } from './components/metricas/metricas.component';
import { FilterEstudianteMetricasPipe } from './pipes/filter-estudiante-metricas.pipe';
import { FilterMiMateriasPipe } from './pipes/filter-mi-materias.pipe';
import { FilterTallerPipe } from './pipes/filter-taller.pipe';
import { FilterRetroTallerPipe } from './pipes/filter-retrotaller.pipe';
import { CalificacionComponent } from "./components/index.paginas";
import { ComentariosComponent } from './components/comentarios/comentarios.component';
import { TraductorComponent } from './components/index.paginas';
import { TraductorAdminComponent } from './components/index.paginas';
import { ChartsModule, ThemeService } from 'ng2-charts';
import { NgCircleProgressModule } from 'ng-circle-progress';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    InicioProfesoresComponent,
    CrearActividadComponent,
    BorrarActividadComponent,
    ModificarActividadComponent,
    SubirContenidoComponent,
    BorrarContenidoComponent,
    BusquedaComponent,
    LoginComponent,
    FilterContentPipe,
    FilterCompetenciaPipe,
    FilterActividadPipe,
    FilterContentDeletePipe,
    RegistroUsuarioComponent,
    InfromacionDocenteComponent,
    AdministrarDocenteComponent,
    FilterTableMateriaDocentePipe,
    FilterActividadDeletePipe,
    InicioAdminComponent,
    HeaderAdminComponent,
    GestionarCompetenciasAdminComponent,
    FilterCompetenciaAdminPipe,
    GestionarUsuariosAdminComponent,
    FilterDocenteAdminPipe,
    FilterEstudiantesAdminPipe,
    GestionarColegioAdminComponent,
    BusquedaVisitanteComponent,
    HeaderVisitanteComponent,
    FilterColegioAdminPipe,
    FilterMateriaactivaAdminPipe,
    DudasComponent,
    FilterDudaPipe,
    MetricasComponent,
    FilterEstudianteMetricasPipe,
    FilterMiMateriasPipe,
    FilterTallerPipe,
    FilterRetroTallerPipe,
    CalificacionComponent,
    ComentariosComponent,
    TraductorComponent,
    TraductorAdminComponent
  ],
  imports: [
    BrowserModule,
    app_routing,
    HttpClientModule,
    FormsModule,
    CommonModule,
    ChartsModule,
    NgCircleProgressModule.forRoot({
      // set defaults here
      radius: 100,
      outerStrokeWidth: 16,
      innerStrokeWidth: 8,
      outerStrokeColor: "#78C000",
      innerStrokeColor: "#C7E596",
      animationDuration: 300,
    }),
    FontAwesomeModule,
    MatStepperModule, 
    BrowserAnimationsModule, 
    MatInputModule, 
    MatButtonModule,
    MatNativeDateModule,
    MatIconModule,
    MatFormFieldModule,
    MatProgressBarModule,
    ReactiveFormsModule
  ],
  providers: [AuthDService, ContentREAService, ActividadService, ThemeService,
    { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true }],
  bootstrap: [AppComponent]
})
export class AppModule { }
