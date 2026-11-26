import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ServicosConcluidosPage } from './servicos-concluidos-page';

describe('ServicosConcluidosPage', () => {
  let component: ServicosConcluidosPage;
  let fixture: ComponentFixture<ServicosConcluidosPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServicosConcluidosPage],
    }).compileComponents();

    fixture = TestBed.createComponent(ServicosConcluidosPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
