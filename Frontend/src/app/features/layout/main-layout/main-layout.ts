import { Component } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './main-layout.html',
  styleUrls: ['./main-layout.scss'],
})
export class MainLayout {
// Router has an event stream.
// Whenever something happens → it emits.
// Examples:
// navigation start,navigation end,cancel,redirect
// Like YouTube notifications.

// Pipe means:
// 👉 we want to filter / modify events.
// Without pipe → we receive EVERYTHING.Too noisy.

// filter(event => event instanceof NavigationEnd)
// We are saying:
// 🛑 ignore everything
// ✅ give me only when navigation FINISHED. Because after finish → URL is final.

// Subscribe means: whenever filtered event happens run this code.

  user : any = null;
  constructor(private router: Router, private auth: AuthService){
    this.auth.user$.subscribe(u => {
      this.user = u;
    });

    this.router.events
    .pipe(filter(event => event instanceof NavigationEnd))
    .subscribe(() => {
      const url = this.router.url;

      if(url.includes('tenant')) this.pageTitle = 'Tenant';
      else if(url.includes('owner')) this.pageTitle = 'Owner';
      else if(url.includes('admin')) this.pageTitle = 'Admin';
      else this.pageTitle = 'Dashboard';
    });
  }
  isSidebarOpen = false;

  toggleSidebar(){
    console.log("toggle clicked");
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  isLoggedIn = true;


  pageTitle = 'Dashboard';

  logout(){
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}
