import { Component, inject } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {Router} from '@angular/router';
import {FooterComponent} from '../components/footer-component/footer-component';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';

@Component({
  imports: [
    FormsModule,
    FooterComponent,
    MatInput,
    MatFormField,
    MatLabel
  ],
  selector: 'app-login-page',
  styleUrl: './login-page.css',
  templateUrl: './login-page.html',
})
export class LoginPage {
  protected usuario: string = "";
  protected senha: string = "";

  private router: Router = inject(Router);


  private auth = {
    username: "mota",
    senha: "mota123",
  }

  protected login() {

    if (this.usuario == "" || this.usuario !== this.auth.username) {
      alert("usuario inválido");
      return;
    }

    if (this.senha == "" || this.senha !== this.auth.senha) {
      alert("senha inválida");
      return;
    }


    this.router.navigate(['/acesso']);
    alert("Bem vindo :)")
  }
}
