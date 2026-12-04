import { Component, Inject } from '@angular/core';
import {Financeiro, OrdemDeServicoService, OrdemServico} from '../ordem-de-servico-service';
import {MatTable} from '@angular/material/table';

@Component({
  imports: [
  ],
  selector: 'app-relatorios-page',
  styleUrl: './relatorios-page.css',
  templateUrl: './relatorios-page.html',
})
export class RelatoriosPage {

  private _ordemServico:OrdemDeServicoService = Inject(OrdemDeServicoService);

  private lista:OrdemServico[] = [];

  protected listaEntradas:Financeiro[] = [];
  protected listaSaidas:Financeiro[] = [];

  protected valorFaturamento = 0;
  protected valorCustos = 0;



  ngOnInit() {
    this._ordemServico.iniciar();
    this.lista = this._ordemServico.carregarLocal();
    this.iniciarFinanceiro();

    console.log(this.valorCustos);
  }

  iniciarFinanceiro() {

    if(this.lista.length ===0){
      return;
    }



      for(const movimentoAtual of this.lista) {


        const novoFinanceiro: Financeiro = {
          dataSaida: movimentoAtual.dataSaida ?? '',
          valor: movimentoAtual.valor ?? 0,
          statusServico: movimentoAtual.status,
          tipoMovimento: '',
        };


        // adicionado a lista de saidas
        if(
          movimentoAtual.status === "RETIRADO_SEM_REPARO" ||
          movimentoAtual.status === "COMPRA"
        ){
          novoFinanceiro.tipoMovimento = "SAÍDA";
          this.listaSaidas.push(novoFinanceiro);
          this.valorCustos = this.valorCustos + movimentoAtual.valor;
        }

        // adicionando a lista de entradas
        if(
          movimentoAtual.status === "RETIRADO_COM_REPARO" ||
          movimentoAtual.status === "VENDA"
        ){
          novoFinanceiro.tipoMovimento = "ENTRADA";
          this.listaEntradas.push(novoFinanceiro);
          this.valorFaturamento = this.valorCustos + movimentoAtual.valor;
        }
      }
  }

}
