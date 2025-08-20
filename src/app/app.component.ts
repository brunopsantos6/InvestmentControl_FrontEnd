import { Component } from '@angular/core';
import { InvestmentListComponent } from './components/investment-list/investment-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [InvestmentListComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Investment Control';
}