import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ToolListComponent } from './tool-list/tool-list.component';
import { ResultListComponent } from './result-list/result-list.component';
import { ErrorViewComponent } from './error-view/error-view.component';
import { Subnet } from './types/subnet';

interface MaskOption {
  prefix: number;
  address: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    FormsModule,
    ToolListComponent,
    ResultListComponent,
    ErrorViewComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  public readonly title = 'calculatorTS';

  public address = signal('');
  public mask = signal('');

  public result = signal<Subnet[]>([]);

  public readonly masks: MaskOption[] = Array.from(
    { length: 30 },
    (_, index) => {
      const prefix = 30 - index;
      return {prefix, address: this.prefixToMask(prefix)};
    }
  );

  private prefixToMask(prefix: number): string {

    return Array.from({ length: 4 }, (_, index) => {
      const bits = Math.max(0, Math.min(8, prefix - index * 8));
      return bits === 0 ? 0 : 256 - Math.pow(2, 8 - bits);
    }).join('.');
  }

  public getResult(value: Subnet[]): void {
    this.result.set(value);
  }
}
