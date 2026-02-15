import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  imports: [RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  constructor(private auth: AuthService, private router: Router){}

  register(){
    this.auth.login('Kareen', 'Tenant');
    this.router.navigateByUrl('/');
  }
}
