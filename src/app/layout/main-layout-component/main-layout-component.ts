import { Component } from '@angular/core';
import {NavbarComponent} from '../../components/navbar-component/navbar-component';
import {RouterOutlet} from '@angular/router';
import {HeaderComponent} from '../../components/header-component/header-component';

@Component({
  imports: [
    NavbarComponent,
    RouterOutlet,
    HeaderComponent
  ],
  selector: 'app-main-layout-component',
  styleUrl: './main-layout-component.css',
  templateUrl: './main-layout-component.html',
})
export class MainLayoutComponent {
    isNavBar: any;
}
