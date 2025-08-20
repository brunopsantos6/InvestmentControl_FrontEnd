import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { 
  Investment, 
  CreateInvestment, 
  UpdateInvestment, 
  TotalInvestedResponse, 
  InvestmentType,
  ApiError 
} from '../models/investment.model';

@Injectable({
  providedIn: 'root'
})
export class InvestmentService {
  private readonly baseUrl = 'http://localhost:3000/api/investments';

  constructor(private http: HttpClient) {}

  /**
   * Busca todos os investimentos
   */
  getAllInvestments(): Observable<Investment[]> {
    return this.http.get<Investment[]>(this.baseUrl)
      .pipe(catchError(this.handleError));
  }

  /**
   * Busca um investimento por ID
   */
  getInvestmentById(id: string): Observable<Investment> {
    return this.http.get<Investment>(`${this.baseUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  /**
   * Busca investimentos por tipo
   */
  getInvestmentsByType(type: InvestmentType): Observable<Investment[]> {
    return this.http.get<Investment[]>(`${this.baseUrl}/type/${type}`)
      .pipe(catchError(this.handleError));
  }

  /**
   * Cria um novo investimento
   */
  createInvestment(investment: CreateInvestment): Observable<Investment> {
    return this.http.post<Investment>(this.baseUrl, investment)
      .pipe(catchError(this.handleError));
  }

  /**
   * Atualiza um investimento existente
   */
  updateInvestment(id: string, investment: UpdateInvestment): Observable<Investment> {
    return this.http.put<Investment>(`${this.baseUrl}/${id}`, investment)
      .pipe(catchError(this.handleError));
  }

  /**
   * Deleta um investimento
   */
  deleteInvestment(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  /**
   * Busca o total investido
   */
  getTotalInvested(): Observable<TotalInvestedResponse> {
    return this.http.get<TotalInvestedResponse>(`${this.baseUrl}/total`)
      .pipe(catchError(this.handleError));
  }

  /**
   * Manipula erros da API
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Ocorreu um erro desconhecido';
    
    if (error.error instanceof ErrorEvent) {
      // Erro do lado do cliente
      errorMessage = `Erro: ${error.error.message}`;
    } else if (error.error && error.error.error) {
      // Erro da API
      errorMessage = error.error.error;
    } else {
      // Erro do servidor
      errorMessage = `Código do erro: ${error.status}\nMensagem: ${error.message}`;
    }
    
    return throwError(() => errorMessage);
  }
}

