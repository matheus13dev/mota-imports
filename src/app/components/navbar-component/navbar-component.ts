import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {Router, RouterLink, RouterLinkActive} from '@angular/router';

@Component({
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  selector: 'app-navbar-component',
  styleUrl: './navbar-component.css',
  templateUrl: './navbar-component.html',
})
export class NavbarComponent {
  @Input() isOpen: boolean = false;
  @Output() isOpenChange = new EventEmitter<boolean>();

  private router = inject(Router)

  toggleOpen(): void {
    this.isOpenChange.emit(!this.isOpen);
  }

  protected readonly alert = alert;

  protected sair() {
    const exit = confirm("tem certeza?");

    if(exit){
      this.router.navigate(["/login"])
    }
    else {
      this.toggleOpen();
      return
    }

  }
}
