import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Investment, InvestmentType, InvestmentTypeLabels } from '../../models/investment.model';
import { InvestmentService } from '../../services/investment.service';
import { InvestmentFormComponent } from '../investment-form/investment-form.component';

import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-investment-list',
  standalone: true,
  imports: [CommonModule, FormsModule, InvestmentFormComponent],
  templateUrl: './investment-list.component.html',
  styleUrls: ['./investment-list.component.scss']
})
export class InvestmentListComponent implements OnInit {
  @ViewChild('chartCanvas', { static: true }) chartCanvas!: ElementRef<HTMLCanvasElement>;
  investments: Investment[] = [];
  loading = false;
  error = '';
  success = '';
  showForm = false;
  editingInvestment: Investment | null = null;
  totalInvested = 0;
  typeAmounts: Record<InvestmentType, number> = {
    [InvestmentType.STOCK]: 0,
    [InvestmentType.FUND]: 0,
    [InvestmentType.BOND]: 0,
    [InvestmentType.CRYPTO]: 0,
    [InvestmentType.OTHER]: 0
  };

  // Propriedades para filtros
  filterType: InvestmentType | '' = '';
  searchTerm = '';

  // Referência aos tipos e labels para uso no template
  investmentTypes = Object.values(InvestmentType);
  investmentTypeLabels = InvestmentTypeLabels;

  // Cores para cada tipo de investimento
  private readonly typeColors: Record<InvestmentType, string> = {
    [InvestmentType.STOCK]: '#1976d2',
    [InvestmentType.FUND]: '#7b1fa2',
    [InvestmentType.BOND]: '#388e3c',
    [InvestmentType.CRYPTO]: '#f57c00',
    [InvestmentType.OTHER]: '#616161'
  };

  constructor(private investmentService: InvestmentService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.loadInvestments();
    this.loadTotalInvested();
  }

  /**
   * Carrega todos os investimentos
   */
  loadInvestments(): void {
    this.loading = true;
    this.error = '';
    this.investmentService.getAllInvestments().subscribe({
      next: (investments) => {
        this.investments = investments;
        this.loading = false;
      },
      error: (error) => {
        setTimeout(() => {
          this.error = typeof error === 'string' ? error : JSON.stringify(error);
          this.loading = false;
          this.cdr.detectChanges();
        }, 0);
      }
    });
  }

  /**
   * Carrega o total investido
   */
  loadTotalInvested(): void {
    this.investmentService.getTotalInvested().subscribe({
      next: (response) => {
        this.totalInvested = response.totalInvestedAmount;
      },
      error: (error) => {
        console.error('Erro ao carregar total investido:', error);
      }
    });
  }

  /**
   * Abre o formulário para criar novo investimento
   */
  openCreateForm(): void {
    this.editingInvestment = null;
    this.showForm = true;
    this.clearMessages();
  }

  /**
   * Abre o formulário para editar investimento
   */
  openEditForm(investment: Investment): void {
    this.editingInvestment = investment;
    this.showForm = true;
    this.clearMessages();
  }

  /**
   * Fecha o formulário
   */
  closeForm(): void {
    this.showForm = false;
    this.editingInvestment = null;
  }

  /**
   * Manipula o evento de salvamento do formulário
   */
  onInvestmentSaved(): void {
    this.closeForm();
    this.loadInvestments();
    this.loadTotalInvested();
    this.showSuccess('Investimento salvo com sucesso!');
  }

  /**
   * Deleta um investimento
   */
  deleteInvestment(investment: Investment): void {
    if (confirm(`Tem certeza que deseja excluir o investimento "${investment.name}"?`)) {
      this.loading = true;
      this.clearMessages();

      this.investmentService.deleteInvestment(investment.id).subscribe({
        next: () => {
          this.loadInvestments();
          this.loadTotalInvested();
          this.showSuccess('Investimento excluído com sucesso!');
        },
        error: (error) => {
          this.error = error;
          this.loading = false;
        }
      });
    }
  }

  /**
   * Retorna os investimentos filtrados
   */
  get filteredInvestments(): Investment[] {
    let filtered = this.investments;

    // Filtro por tipo
    if (this.filterType) {
      filtered = filtered.filter(inv => inv.type === this.filterType);
    }

    // Filtro por termo de busca
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(inv =>
        inv.name.toLowerCase().includes(term) ||
        this.investmentTypeLabels[inv.type].toLowerCase().includes(term)
      );
    }

    return filtered;
  }

  /**
   * Formata a data para exibição
   */
  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
  }

  /**
   * Limpa as mensagens de erro e sucesso
   */
  private clearMessages(): void {
    this.error = '';
    this.success = '';
  }

  /**
   * Exibe mensagem de sucesso
   */
  private showSuccess(message: string): void {
    this.success = message;
    setTimeout(() => {
      this.success = '';
    }, 5000);
  }
  

  /**
   * Calcula o valor total por tipo de investimento
   */
  private calculateTypeAmounts(): Record<InvestmentType, number> {
    const amounts: Record<InvestmentType, number> = {
      [InvestmentType.STOCK]: 0,
      [InvestmentType.FUND]: 0,
      [InvestmentType.BOND]: 0,
      [InvestmentType.CRYPTO]: 0,
      [InvestmentType.OTHER]: 0
    };
    
    this.investments.forEach(investment => {
      amounts[investment.type] += investment.investedAmount;
    });
    return amounts;
  }

  /**
   * Formata valor monetário
   */
  formatCurrency(value: number): string {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  }

  /**
   * Getter para verificar se há dados para exibir
   */
  get hasData(): boolean {
    return this.investments.length > 0;
  }

  /**
   * Getter para obter estatísticas resumidas
   */
  get statistics() {
    const typeAmounts = this.calculateTypeAmounts();
    const total = Object.values(typeAmounts).reduce((sum, amount) => sum + amount, 0);

    const stats = Object.entries(typeAmounts)
      .filter(([_, amount]) => amount > 0)
      .map(([type, amount]) => ({
        type: type as InvestmentType,
        label: InvestmentTypeLabels[type as InvestmentType],
        amount,
        percentage: total > 0 ? (amount / total) * 100 : 0,
        color: this.typeColors[type as InvestmentType]
      }))
      .sort((a, b) => b.amount - a.amount);

    return {
      items: stats,
      total,
      count: this.investments.length
    };
  }
}
