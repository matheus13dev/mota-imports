import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ServicosPendentesPage } from './servicos-pendentes-page';

describe('ServicosPendentesPage', () => {
  let component: ServicosPendentesPage;
  let fixture: ComponentFixture<ServicosPendentesPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServicosPendentesPage],
    }).compileComponents();

    fixture = TestBed.createComponent(ServicosPendentesPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
