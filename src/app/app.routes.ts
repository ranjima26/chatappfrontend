import { Routes } from '@angular/router';



export const routes: Routes = [

  {
    path: 'auth',
    loadChildren: () =>
      import('./features/auth/auth-module')
        .then(m => m.AuthModule)
  },

  
  {
    path: 'dashboard',
    loadChildren: () =>
      import('./features/dashboard/dashboard-module')
        .then(m => m.DashboardModule)
  },

  {
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full'
  },
  
  {
    path: 'chat',
    loadChildren: () =>
      import('./features/chat/chat-module')
        .then(m => m.ChatModule)
  },
   {
    path: 'admin',
    loadChildren: () =>
      import('./admin/admin-module').then(m => m.AdminModule)
  }
 
];


