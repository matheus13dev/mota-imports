import {Component, EventEmitter, Output} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {MatLabel} from '@angular/material/input';

@Component({
  imports: [
    FormsModule,
    MatLabel
  ],
  selector: 'app-search-bar-component',
  styleUrl: './search-bar-component.css',
  templateUrl: './search-bar-component.html',
})
export class SearchBarComponent {
  protected textoPesquisar: string = "";

  @Output() search = new EventEmitter<string>();

  limpar(){
    this.textoPesquisar = "";
    this.buscar();
  }

  protected buscar() {
    this.search.emit(this.textoPesquisar)
  }
}
