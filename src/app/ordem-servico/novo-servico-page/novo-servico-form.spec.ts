import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NovoServicoForm } from './novo-servico-form';

describe('NovoServicoForm', () => {
  let component: NovoServicoForm;
  let fixture: ComponentFixture<NovoServicoForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NovoServicoForm],
    }).compileComponents();

    fixture = TestBed.createComponent(NovoServicoForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
