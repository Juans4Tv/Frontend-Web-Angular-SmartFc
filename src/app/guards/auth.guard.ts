import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DocenteGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> | Promise<boolean> | boolean {
    const idDocente = localStorage.getItem('ID_DOCENTE');
    const token = localStorage.getItem('ACCESS_TOKEN');
    if (idDocente && token) {
      return true;
    }
    this.router.navigate(['/login']);
    return false;
  }
}

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> | Promise<boolean> | boolean {
    const idAdmin = localStorage.getItem('ID_ADMIN');
    const token = localStorage.getItem('ACCESS_TOKEN');
    if (idAdmin && token) {
      return true;
    }
    this.router.navigate(['/login']);
    return false;
  }
}
