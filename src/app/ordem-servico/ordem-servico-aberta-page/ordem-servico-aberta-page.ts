import {Component, inject, Input} from '@angular/core';
import {OrdemDeServicoService, OrdemServico, StatusServico} from '../ordem-de-servico-service';
import {MatCard,MatCardTitle} from '@angular/material/card';
import {MatFormField, MatLabel} from '@angular/material/input';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatOption} from '@angular/material/core';
import {MatSelect} from '@angular/material/select';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  imports: [
    MatCard,
    MatCardTitle,
    MatFormField,
    MatLabel,
    ReactiveFormsModule,
    MatOption,
    MatSelect,
    FormsModule
  ],
  selector: 'app-ordem-servico-aberta-page',
  styleUrl: './ordem-servico-aberta-page.css',
  templateUrl: './ordem-servico-aberta-page.html',
})
export class OrdemServicoAbertaPage {

  private route: ActivatedRoute = inject(ActivatedRoute);
  private router: Router = inject(Router);
  private origem:string = "/acesso";
  private service: OrdemDeServicoService = inject(OrdemDeServicoService);

  @Input() ordemServico?: OrdemServico;
  novoStatus?:StatusServico;
  protected isStatus: boolean = false;


  constructor() {
    const nav = this.router.getCurrentNavigation();
    const stateOrigem = nav?.extras?.state?.['origem'] ?? history.state?.origem;
    if (stateOrigem) {
      this.origem = stateOrigem;
    }
  }
  ngOnInit() {

    const idParam = this.route.snapshot.paramMap.get('id');

    if(idParam){
      const id = Number(idParam);

      const encontrada = this.service.buscarPorId(id);
      if(encontrada){
        this.ordemServico = encontrada;
      }

    }

  }

  alterarStatus(){
    if(this.ordemServico && this.novoStatus){
      this.ordemServico.status = this.novoStatus;
      this.service.atualizarOS(this.ordemServico);
    }

    this.isStatus = !this.isStatus;

    alert("Status Atualizado com sucesso!");
    this.voltar();

  }

  protected voltar() {
    this.router.navigate([this.origem]);
  }

  protected imprimir() {

    window.print();
  }

  traduzirBoolean(sentenca:boolean | undefined) {
    if(sentenca){
      return "Sim"
    }
    else {
      return "Não"
    }

    return "Sim"
  }
}
