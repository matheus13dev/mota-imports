import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {HeaderComponent} from './components/header-component/header-component';
import {NavbarComponent} from './components/navbar-component/navbar-component';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('mota-frontend');
  protected isNavBar: boolean = false;
}
