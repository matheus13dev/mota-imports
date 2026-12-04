import {Component, inject, Input} from '@angular/core';
import {OrdemServico} from '../../ordem-de-servico-service';
import {MatCard, MatCardContent, MatCardHeader, MatCardTitle} from '@angular/material/card';
import {Router} from '@angular/router';

@Component({
  imports: [
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent
  ],
  selector: 'app-lista-ordem-servico-component',
  styleUrl: './lista-pendentes-component.css',
  templateUrl: './lista-pendentes-component.html',
})
export class ListaPendentesComponent {

  @Input() listaOS:OrdemServico[] = [];
  @Input() paginaOrigin!: string;

  private route = inject(Router)

  protected abrirDetalhes(id:number|undefined) {
    if(id){
      console.log(this.paginaOrigin)
      this.route.navigate(["/acesso/aberto",id],{
        queryParams:{origem: this.paginaOrigin}
      })
    }
  }
}
