import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Dashboard } from './dashboard/dashboard';
import { Dashboardhome } from './dashboardhome/dashboardhome';

const routes: Routes = [
  {
    path: '',
    component: Dashboard,
    children: [
      { path: '', component: Dashboardhome },
      
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule {}