import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {tap} from 'rxjs';

export interface OrdemServico {
  id: number;
  codigoOS: string;
  tipo: TipoServico;
  status: StatusServico;
  dataEntrada: string;
  dataSaida?: string;
  valor: number;
  dadosAparelho: DadosAparelho;
  dadosClientes: DadosCliente;
  laudoCheck: LaudoCheck;
}

export interface DadosAparelho {
  marca: string;
  modelo: string;
  cor: string;
  senha: string;
}

export interface DadosCliente {
  nome: string;
  cpf: string;
  telefone: string;
  endereco: string;
}

export interface LaudoCheck {
  liga: boolean;
  carrega: boolean;
  acessorios: string;
  defeitoRelatado: string;
  observacoesFisicas: string;
  parecerTecnico: string;
}


export type StatusServico =
  | 'AGUARDANDO_APROVAÇÃO'
  | 'AGUARDANDO_PECA'
  | 'EM_ANALISE'
  | 'EM_REPARO'
  | 'CONCLUIDO'
  | 'RETIRADO_SEM_REPARO'
  | 'RETIRADO_COM_REPARO'
  | 'COMPRA'
  | 'VENDA'
  | '';


export type TipoServico =
  | "MANUTENCAO"
  | "COMPRA"
  | "VENDA"
  | "";

export interface Financeiro {
  dataSaida?: string;
  valor?: number;
  statusServico?: StatusServico;
  tipoMovimento?: TipoMovimento;
}

export type TipoMovimento =
  | "ENTRADA"
  | "SAÍDA"
  | "";

@Injectable({
  providedIn: 'root'
})
export class OrdemDeServicoService {

  private http = inject(HttpClient);
  private apiUrl: string = "/ordens-servico-mock.json";

  listaOrdemServico: OrdemServico[] = [];


  iniciar() {
    const local =  this.carregarLocal();
    if(local.length >0){
      this.listaOrdemServico = local;
      return;
    }

    this.http.get<OrdemServico[]>(this.apiUrl).pipe(tap(lista => {
      this.listaOrdemServico = lista;
      this.salvarLocal(lista);
    })
    ).subscribe();
  }

  listarServicosConcluidos(){
    return this.listaOrdemServico.filter(item=> item.status === "CONCLUIDO" || item.status === "RETIRADO_SEM_REPARO" || item.status === "RETIRADO_COM_REPARO");
  }

  listarServicosPendentes(){
    return this.listaOrdemServico.filter(item=> item.status !== "CONCLUIDO" && item.status !== "RETIRADO_SEM_REPARO" && item.status !== "RETIRADO_COM_REPARO");
  }




  novoRegistro(novoItem:OrdemServico){
    this.listaOrdemServico.push(novoItem);
    alert("salvo com sucesso!");
    this.salvarLocal(this.listaOrdemServico);
  }

  deletarRegistro(id:number){
    const novaLista = this.listaOrdemServico.filter(item => item.id != id);
    this.listaOrdemServico = novaLista;
    this.salvarLocal(novaLista);
  }

  buscarPorId(id: number): OrdemServico | undefined {
    return this.listaOrdemServico.find(item => item.id === id);
  }


  salvarLocal(novaListaOrdemServico: OrdemServico[]) {
    localStorage.setItem('ordem de servicos', JSON.stringify(novaListaOrdemServico));
  }

  carregarLocal(): OrdemServico[] {
    const string = localStorage.getItem('ordem de servicos');

    if(string){
      return JSON.parse(string);
    }

    return [];

  }


  atualizarOS(osAtualizada: OrdemServico) {

    const index = this.listaOrdemServico.findIndex(item => item.id === osAtualizada.id);

    if(index !== -1) {
      this.listaOrdemServico[index] = osAtualizada;
      this.salvarLocal(this.listaOrdemServico);
    }
  }
}
