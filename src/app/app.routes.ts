import { Routes } from '@angular/router';
import {LoginPage} from './login-page/login-page';
import {RelatoriosPage} from './ordem-servico/relatorios-page/relatorios-page';
import {MainLayoutComponent} from './layout/main-layout-component/main-layout-component';
import {ServicosConcluidosPage} from './ordem-servico/servicos-concluidos-page/servicos-concluidos-page';
import {NovoServicoForm} from './ordem-servico/novo-servico-page/novo-servico-form';
import {ServicosPendentesPage} from './ordem-servico/servicos-pendentes-page/servicos-pendentes-page';
import {OrdemServicoAbertaPage} from './ordem-servico/ordem-servico-aberta-page/ordem-servico-aberta-page';

export const routes: Routes = [
  {path:"",component:LoginPage},
  {path:"login",component:LoginPage},
  {path:"acesso",component: MainLayoutComponent,children:[
      {path:"ordens-de-servico-pendentes",component: ServicosPendentesPage},
      {path:"ordens-de-servico-concluidos",component: ServicosConcluidosPage},
      {path:"novo-registro",component:NovoServicoForm},
      {path:"relatorios",component: RelatoriosPage},
      {path:"aberto/:id",component: OrdemServicoAbertaPage},
      {path:"",component: ServicosPendentesPage,pathMatch:"full"},
    ]},
  { path: '**', redirectTo: 'login' }

];
