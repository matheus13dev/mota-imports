import {Component, inject} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {OrdemDeServicoService, OrdemServico, TipoServico} from '../ordem-de-servico-service';
import {ListaPendentesComponent} from '../components/lista-ordem-servico-component/lista-pendentes-component';
import {SearchBarComponent} from '../components/search-bar-component/search-bar-component';

@Component({
  imports: [
    FormsModule,
    ListaPendentesComponent,
    SearchBarComponent
  ],
  selector: 'app-servicos-concluidos-page',
  styleUrl: './servicos-concluidos-page.css',
  templateUrl: './servicos-concluidos-page.html',
})
export class ServicosConcluidosPage {

  protected rotaPagina: string= "/ordens-de-servico-concluidos";
  protected tipoServico:TipoServico = "";
  private listaConcluidos: OrdemServico[] = [];

  private service = inject(OrdemDeServicoService);
  protected textoPesquisar: string = "";


  ngOnInit() {
    this.service.iniciar();
    this.listaConcluidos = this.service.listarServicosConcluidos();
    console.log(this.listaConcluidos);
  }

  protected listaFiltrada() {
    const termo = this.textoPesquisar.trim().toLocaleLowerCase();
    const termoDigitos = termo.replace(/\D/g, '');
    const base = this.listaConcluidos;

    if (!termo) {
      return base;
    }

    return base.filter(item => {
      const codigo = (item.codigoOS ?? '').toLocaleLowerCase();
      const nome = (item.dadosClientes?.nome ?? '').toLocaleLowerCase();
      const marca = (item.dadosAparelho?.marca ?? '').toLocaleLowerCase();
      const modelo = (item.dadosAparelho?.modelo ?? '').toLocaleLowerCase();

      const cpfDigitos = (item.dadosClientes?.cpf ?? '').replace(/\D/g, '');
      const telefoneDigitos = (item.dadosClientes?.telefone ?? '').replace(/\D/g, '');

      const bateTexto =
        codigo.includes(termo) ||
        nome.includes(termo) ||
        marca.includes(termo) ||
        modelo.includes(termo);

      const bateDigitos =
        termoDigitos.length > 0 &&
        (cpfDigitos.includes(termoDigitos) || telefoneDigitos.includes(termoDigitos));

      return bateTexto || bateDigitos;
    });
  }


}
