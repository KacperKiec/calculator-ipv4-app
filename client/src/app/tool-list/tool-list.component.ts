import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
  ViewChild,
  DestroyRef,
  inject
} from '@angular/core';
import { Subnet } from '../types/subnet';
import { ApiService } from '../api-service/api.service';
import { ParamControllerComponent } from '../param-controller/param-controller.component';
import { ActionType } from '../types/action';
import { Observable, EMPTY } from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

type ToolMode =
  | 'Adres sieci'
  | 'Adres rozgłoszeniowy'
  | 'Podsieci ze względu na liczbę podsieci'
  | 'Podsieci ze względu na liczbę hostów'
  | 'Podsieci ze zmienną maską';

@Component({
  selector: 'app-tool-list',
  standalone: true,
  imports: [ParamControllerComponent],
  templateUrl: './tool-list.component.html',
  styleUrl: './tool-list.component.css'
})
export class ToolListComponent {

  @Input() address = '';
  @Input() mask = '';

  @Output() emitResult = new EventEmitter<Subnet[]>();

  @ViewChild(ParamControllerComponent)
  private paramController?: ParamControllerComponent;

  public dropdownStatus = false;
  public isLoading = false;
  public addressInvalid = false;
  public maskInvalid = false;

  public readonly modes: ToolMode[] = [
    'Adres sieci',
    'Adres rozgłoszeniowy',
    'Podsieci ze względu na liczbę podsieci',
    'Podsieci ze względu na liczbę hostów',
    'Podsieci ze zmienną maską'
  ];

  private readonly destroyRef = inject(DestroyRef);

  constructor(
    private apiService: ApiService,
    private elementRef: ElementRef
  ) {}

  @HostListener('document:click', ['$event'])
  public onClickOutside(event: MouseEvent): void {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.dropdownStatus = false;
    }
  }

  @HostListener('document:keydown.escape')
  public onEscape(): void {
    this.dropdownStatus = false;
  }

  public toggleDropdown(): void {
    this.dropdownStatus = !this.dropdownStatus;
  }

  public selectFunction(mode: ToolMode): void {
    this.dropdownStatus = false;

    this.addressInvalid = !this.verifyAddress();
    this.maskInvalid = !this.mask.trim();

    if (this.addressInvalid || this.maskInvalid) {
      return;
    }

    this.paramController?.removeOptimalParam();
    this.paramController?.removeParam();

    switch (mode) {
      case 'Adres sieci':
        this.cleanResult();
        this.runRequest(
          this.apiService.getNetAddress(this.address, this.mask)
        );
        break;

      case 'Adres rozgłoszeniowy':
        this.cleanResult();
        this.runRequest(
          this.apiService.getBroadcastAddress(this.address, this.mask)
        );
        break;

      case 'Podsieci ze względu na liczbę podsieci':
        this.paramController?.addParam('Liczba podsieci');
        break;

      case 'Podsieci ze względu na liczbę hostów':
        this.paramController?.addParam('Liczba hostów');
        break;

      case 'Podsieci ze zmienną maską':
        this.paramController?.createOptimalParam();
        break;
    }
  }

  public executeAction(params: [ActionType, number[]]): void {
    this.cleanResult();
    const [action, values] = params;

    switch (action) {
      case 'hosts':
        this.runRequest(
          this.apiService.getSubnetsHosts(
            this.address,
            this.mask,
            values[0]
          )
        );
        break;
      case 'nets':
        this.runRequest(
          this.apiService.getSubnetsNets(
            this.address,
            this.mask,
            values[0]
          )
        );
        break;
      case 'optimal':
        this.runRequest(
          this.apiService.getSubnetsOptimal(
            this.address,
            this.mask,
            values
          )
        );
        break;
    }

    this.paramController?.removeOptimalParam();
    this.paramController?.removeParam();
  }

  private runRequest(
    request: Observable<Subnet | Subnet[]>
  ): void {
    this.isLoading = true;

    request.pipe(
      takeUntilDestroyed(this.destroyRef),

      catchError(() => EMPTY),

      finalize(() => {
        this.isLoading = false;
      })

    ).subscribe(result => {
      const subnets = Array.isArray(result) ? result : [result];
      this.emitResult.emit(subnets);
    });
  }

  public verifyAddress(): boolean {
    const ipv4Regex = /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;
    return ipv4Regex.test(this.address.trim());
  }

  public cleanResult(): void {
    this.emitResult.emit([]);
  }
}
