import {Component, EventEmitter, Input, Output} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-header-component',
  styleUrl: './header-component.css',
  templateUrl: './header-component.html',
})
export class HeaderComponent {


  @Input() isNavBar = false;
  @Output() isNavBarChange = new EventEmitter<boolean>();

  protected toggleNavBar() {
    this.isNavBarChange.emit(!this.isNavBar);
  }
}
