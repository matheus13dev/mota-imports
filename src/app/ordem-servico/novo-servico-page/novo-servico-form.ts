import {Component, inject} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {MatOption, MatSelect} from '@angular/material/select';
import {MatButton} from '@angular/material/button';
import {MatCheckbox} from '@angular/material/checkbox';
import {MatCard, MatCardContent, MatCardHeader, MatCardTitle} from '@angular/material/card';
import {OrdemDeServicoService, OrdemServico, StatusServico, TipoServico} from '../ordem-de-servico-service';
import {Router} from '@angular/router';

@Component({
  imports: [
    FormsModule,
    MatSelect,
    MatOption,
    MatLabel,
    MatInput,
    MatFormField,
    MatButton,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent
  ],
  selector: 'app-novo-servico-page',
  styleUrl: './novo-servico-form.css',
  templateUrl: './novo-servico-form.html',
})

export class NovoServicoForm {
  protected tipoServico: TipoServico = "";
  protected statusServico: StatusServico = "";
  protected valor: number = 0;
  protected marca: string = "";
  protected modelo: string = "";
  protected cor: string = "";
  protected senha: string = "";
  protected nomeCliente: string = "";
  protected CpfCliente: string = "";
  protected telefoneCliente: string = "";
  protected enderecoCliente: string = "";
  protected isLiga: boolean = true;
  protected isCarrega: boolean = true;
  protected acessorios: string = "";
  protected defeitoRelatado: string = "";
  protected observacoesFisicas: string = "";
  protected parecerTecnico: string = "";





  private service = inject(OrdemDeServicoService);
  private router: Router = inject(Router);

  private listaOrdemServico: OrdemServico[] = this.service.listaOrdemServico;



  protected salvar() {

    console.log(this.isLiga);
    console.log(this.isCarrega);

    if(this.tipoServico == null || this.tipoServico == undefined || this.tipoServico == "") {
      alert("Falta de Identifdicação do tipo de servico!");
      return;
    }
    if(this.marca == ""){
      alert("Preencha a marca do telefone");
      return;
    }

    if(this.modelo == ""){
      alert("Preencha o modelo do telefone");
      return;
    }

    if(this.nomeCliente == ""){
      alert("Nome do cliente é obrigatório");
      return;
    }

    if(this.telefoneCliente == "" || this.telefoneCliente == "Sem telefone"){
      this.telefoneCliente = "Sem telefone";
    }

    if(this.statusServico == null || this.statusServico == undefined || this.statusServico == ""){
      this.statusServico = "EM_ANALISE";
    }



    const proximoId =
      this.listaOrdemServico.reduce((maior, item) => Math.max(maior, item.id ?? 0), 0) + 1;

    const data = new Date().getTime().toLocaleString('pt-BR');

    const objeto: OrdemServico = {
      id: proximoId, // ou gere um ID dinâmico se necessário
      codigoOS: "OS-"+ data, // ajuste conforme suas propriedades
      tipo: this.tipoServico,
      status: this.statusServico,
      dataEntrada: new Date().toDateString(), // Correção de 'new Date.now()' para 'new Date()'

      // Mapeando os campos conforme a estrutura do seu modelo/serviço
      valor: this.valor,


        dadosAparelho: {
          marca: this.marca,
          modelo: this.modelo,
          cor: this.cor,
          senha: this.senha
        },

      dadosClientes: {
        nome: this.nomeCliente,
        cpf: this.CpfCliente,
        telefone: this.telefoneCliente,
        endereco: this.enderecoCliente
      },
      laudoCheck: {
        liga:this.isLiga,
        carrega:this.isCarrega,
        acessorios: this.acessorios,
        defeitoRelatado: this.defeitoRelatado,
        observacoesFisicas: this.observacoesFisicas,
        parecerTecnico: this.parecerTecnico
      }
    };

    this.service.novoRegistro(objeto);
    this.router.navigate(['/acesso']);

    }
}
