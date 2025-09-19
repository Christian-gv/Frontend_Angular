import { Routes } from '@angular/router';
import { DestinoList } from './destinos/destino-list/destino-list';
import { DestinoForm } from './destinos/destino-form/destino-form';
import { TuristaList } from './turistas/turista-list/turista-list';
import { TuristaForm } from './turistas/turista-form/turista-form';
import { ReservaList } from './reservas/reserva-list/reserva-list';
import { ReservaForm } from './reservas/reserva-form/reserva-form';

export const routes: Routes = [
     { path: 'destinos', component: DestinoList },
  { path: 'destinos/crear', component: DestinoForm },
  { path: 'destinos/editar/:id', component: DestinoForm },

  // Rutas para Turistas
  { path: 'turistas', component: TuristaList },
  { path: 'turistas/crear', component: TuristaForm},
  { path: 'turistas/editar/:id', component: TuristaForm },

  // Rutas para Reservas
  { path: 'reservas', component: ReservaList },
  { path: 'reservas/crear', component: ReservaForm },
  { path: 'reservas/editar/:id', component: ReservaForm },

  // Ruta de redirección por defecto (opcional)
  { path: '', redirectTo: '/destinos', pathMatch: 'full' }
];
