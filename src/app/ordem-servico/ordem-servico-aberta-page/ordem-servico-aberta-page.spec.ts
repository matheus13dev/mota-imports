import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrdemServicoAbertaPage } from './ordem-servico-aberta-page';

describe('OrdemServicoAbertaPage', () => {
  let component: OrdemServicoAbertaPage;
  let fixture: ComponentFixture<OrdemServicoAbertaPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrdemServicoAbertaPage],
    }).compileComponents();

    fixture = TestBed.createComponent(OrdemServicoAbertaPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
