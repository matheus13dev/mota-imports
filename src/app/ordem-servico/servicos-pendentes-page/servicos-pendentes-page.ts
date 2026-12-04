import {Component, inject, Service} from '@angular/core';
import {ListaPendentesComponent} from '../components/lista-ordem-servico-component/lista-pendentes-component';
import {OrdemDeServicoService, OrdemServico, TipoServico} from '../ordem-de-servico-service';
import {FormsModule} from '@angular/forms';
import {SearchBarComponent} from '../components/search-bar-component/search-bar-component';

@Component({
  imports: [
    ListaPendentesComponent,
    FormsModule,
    SearchBarComponent
  ],
  selector: 'app-servicos-pendentes-page',
  styleUrl: './servicos-pendentes-page.css',
  templateUrl: './servicos-pendentes-page.html',
})
export class ServicosPendentesPage {

  protected rotaPagina: string= "/ordens-de-servico-pendentes";

  protected tipoServico:TipoServico = "";
  private listaPendente:OrdemServico[] = []
  private service = inject(OrdemDeServicoService);

  protected textoPesquisar: string = "";


  ngOnInit() {
    this.service.iniciar();
    this.listaPendente = this.service.listarServicosPendentes();
    console.log(this.listaPendente);
  }

  protected listaFiltrada() {
    const termo = this.textoPesquisar.trim().toLocaleLowerCase();
    const termoDigitos = termo.replace(/\D/g, '');
    const base = this.listaPendente;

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
