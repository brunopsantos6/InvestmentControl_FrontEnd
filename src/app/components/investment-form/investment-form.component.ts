import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Investment, CreateInvestment, UpdateInvestment, InvestmentType, InvestmentTypeLabels } from '../../models/investment.model';
import { InvestmentService } from '../../services/investment.service';

@Component({
  selector: 'app-investment-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './investment-form.component.html',
  styleUrls: ['./investment-form.component.scss']
})
export class InvestmentFormComponent implements OnInit {
  @Input() investment: Investment | null = null;
  @Output() saved = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  // Dados do formulário
  formData = {
    name: '',
    type: InvestmentType.STOCK,
    investedAmount: 0,
    investmentDate: ''
  };

  // Estados do componente
  loading = false;
  error = '';

  // Referências para o template
  investmentTypes = Object.values(InvestmentType);
  investmentTypeLabels = InvestmentTypeLabels;

  constructor(private investmentService: InvestmentService) {}

  /**
   * Retorna a data máxima permitida (hoje)
   */
  get maxDate(): string {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }

  /**
   * Verifica se a data está no futuro
   */
  isDateInFuture(): boolean {
    if (!this.formData.investmentDate) return false;
    
    // Cria a data mantendo o fuso horário local
    const [year, month, day] = this.formData.investmentDate.split('-').map(Number);
    const investmentDate = new Date(year, month - 1, day);
    
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Início do dia atual
    
    return investmentDate > today;
  }

  ngOnInit(): void {
    if (this.investment) {
      // Modo edição - preenche o formulário com os dados existentes
      this.formData = {
        name: this.investment.name,
        type: this.investment.type,
        investedAmount: this.investment.investedAmount,
        investmentDate: this.formatDateForInput(this.investment.investmentDate)
      };
    } else {
      // Modo criação - define data atual como padrão
      this.formData.investmentDate = this.formatDateForInput(new Date().toISOString());
    }
  }

  /**
   * Submete o formulário
   */
  onSubmit(): void {
    if (!this.isFormValid()) {
      return;
    }

    this.loading = true;
    this.error = '';

    if (this.investment) {
      // Atualizar investimento existente
      this.updateInvestment();
    } else {
      // Criar novo investimento
      this.createInvestment();
    }
  }

  /**
   * Cria um novo investimento
   */
  private createInvestment(): void {
    const createData: CreateInvestment = {
      name: this.formData.name.trim(),
      type: this.formData.type,
      investedAmount: this.formData.investedAmount,
      investmentDate: this.formatDateForApi(this.formData.investmentDate)
    };

    this.investmentService.createInvestment(createData).subscribe({
      next: () => {
        this.loading = false;
        this.saved.emit();
      },
      error: (error) => {
        this.error = error;
        this.loading = false;
      }
    });
  }

  /**
   * Atualiza um investimento existente
   */
  private updateInvestment(): void {
    if (!this.investment) return;

    const updateData: UpdateInvestment = {
      name: this.formData.name.trim(),
      type: this.formData.type,
      investedAmount: this.formData.investedAmount,
      investmentDate: this.formatDateForApi(this.formData.investmentDate)
    };

    this.investmentService.updateInvestment(this.investment.id, updateData).subscribe({
      next: () => {
        this.loading = false;
        this.saved.emit();
      },
      error: (error) => {
        this.error = error;
        this.loading = false;
      }
    });
  }

  /**
   * Cancela a operação
   */
  onCancel(): void {
    this.cancelled.emit();
  }

  /**
   * Valida o formulário
   */
  private isFormValid(): boolean {
    // Limpa erro anterior
    this.error = '';

    // Validação do nome
    if (!this.formData.name.trim()) {
      this.error = 'O nome do investimento é obrigatório.';
      return false;
    }

    if (this.formData.name.trim().length > 255) {
      this.error = 'O nome do investimento deve ter no máximo 255 caracteres.';
      return false;
    }

    // Validação do valor
    if (this.formData.investedAmount <= 0) {
      this.error = 'O valor investido deve ser maior que zero.';
      return false;
    }

    // Validação da data
    if (!this.formData.investmentDate) {
      this.error = 'A data do investimento é obrigatória.';
      return false;
    }

    // Cria a data mantendo o fuso horário local
    const [year, month, day] = this.formData.investmentDate.split('-').map(Number);
    const investmentDate = new Date(year, month - 1, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Início do dia atual

    if (investmentDate > today) {
      this.error = 'A data do investimento não pode estar no futuro.';
      return false;
    }

    return true;
  }

  /**
   * Formata a data da API para o input date
   */
  private formatDateForInput(dateString: string): string {
    const date = new Date(dateString);
    return date.toISOString().split('T')[0];
  }

  /**
   * Formata a data do input para envio à API
   */
  private formatDateForApi(dateString: string): string {
    // Cria a data mantendo o fuso horário local para evitar problemas de timezone
    const [year, month, day] = dateString.split('-').map(Number);
    const date = new Date(year, month - 1, day, 12, 0, 0); // Meio-dia para evitar problemas de timezone
    return date.toISOString();
  }

  /**
   * Getter para o título do formulário
   */
  get formTitle(): string {
    return this.investment ? 'Editar Investimento' : 'Novo Investimento';
  }

  /**
   * Getter para o texto do botão de submit
   */
  get submitButtonText(): string {
    return this.investment ? 'Atualizar' : 'Criar';
  }
}
