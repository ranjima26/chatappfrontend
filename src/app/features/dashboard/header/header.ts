import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
searchText: string = '';
routers= inject(Router)

  constructor(private router: Router){}

  logout(){
    localStorage.clear();
   
    this.router.navigateByUrl('/login');
    
  }
}
