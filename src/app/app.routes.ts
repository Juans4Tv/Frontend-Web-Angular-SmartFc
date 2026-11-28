import { RouterModule, Routes } from '@angular/router';
import { DocenteGuard, AdminGuard } from './guards/auth.guard';

import {
    InicioProfesoresComponent,
    SubirContenidoComponent,
    BorrarContenidoComponent,
    CrearActividadComponent,
    ModificarActividadComponent,
    BorrarActividadComponent,
    BusquedaComponent,
    LoginComponent,
    RegistroUsuarioComponent,
    InfromacionDocenteComponent,
    AdministrarDocenteComponent,
    InicioAdminComponent,
    GestionarCompetenciasAdminComponent,
    GestionarUsuariosAdminComponent,
    GestionarColegioAdminComponent,
     BusquedaVisitanteComponent,
     DudasComponent,
     MetricasComponent,
     TraductorComponent,
     TraductorAdminComponent
} from './components/index.paginas';

const app_routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: 'registroProfesor', component: RegistroUsuarioComponent },
    { path: 'inicioProfesores', component: InicioProfesoresComponent, canActivate: [DocenteGuard] },
    { path: 'InformacionProfesor', component: InfromacionDocenteComponent, canActivate: [DocenteGuard] },
    { path: 'AdministrarProfesor', component: AdministrarDocenteComponent, canActivate: [DocenteGuard] },
    { path: 'subirContenido', component: SubirContenidoComponent, canActivate: [DocenteGuard] },
    { path: 'borrarContenido', component: BorrarContenidoComponent, canActivate: [DocenteGuard] },
    { path: 'crearActividad', component: CrearActividadComponent, canActivate: [DocenteGuard] },
    { path: 'modificarActividad', component: ModificarActividadComponent, canActivate: [DocenteGuard] },
    { path: 'borrarActividad', component: BorrarActividadComponent, canActivate: [DocenteGuard] },
    { path: 'busqueda', component: BusquedaComponent, canActivate: [DocenteGuard] },
    { path: 'inicioAdmin', component: InicioAdminComponent, canActivate: [AdminGuard] },
    { path: 'gestionarCompetenciasAdmin', component: GestionarCompetenciasAdminComponent, canActivate: [AdminGuard] },
    { path: 'gestionarUsuariosAdmin', component: GestionarUsuariosAdminComponent, canActivate: [AdminGuard] },
    { path: 'gestionarColegioAdmin', component: GestionarColegioAdminComponent, canActivate: [AdminGuard] },
    { path: 'busquedaVisitante', component: BusquedaVisitanteComponent },
    { path: 'dudas', component: DudasComponent, canActivate: [DocenteGuard] },
    { path: 'metricas', component: MetricasComponent, canActivate: [DocenteGuard] },
    { path: 'traductor', component: TraductorComponent, canActivate: [DocenteGuard] },
    { path: 'traductor-admin', component: TraductorAdminComponent, canActivate: [AdminGuard] },
    { path: '', pathMatch: 'full', redirectTo: 'login' },
    { path: '**', redirectTo: 'login' }
];

export const app_routing = RouterModule.forRoot(app_routes, {useHash:true});