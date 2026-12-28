import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActionType } from '../types/action';

@Component({
  selector: 'app-param-controller',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './param-controller.component.html',
  styleUrl: './param-controller.component.css'
})
export class ParamControllerComponent {

  @Output() confirmAction = new EventEmitter<[ActionType, number[]]>();

  public isParam = false;
  public isOptimalParam = false;

  public paramValue: number | null = null;
  public subnetValue: number | null = null;

  public subnetSizes: number[] = [];

  public validationError = false;

  public addParam(msg: string): void {
    this.isParam = true;
    this.paramValue = null;
    this.validationError = false;
    this.paramPlaceholder = msg;
  }

  public paramPlaceholder = '';

  public confirmParam(): void {
    if (
      this.paramValue === null ||
      !Number.isInteger(this.paramValue) ||
      this.paramValue < 1 ||
      this.paramValue > 65534
    ) {
      this.validationError = true;
      return;
    }

    const action: ActionType = this.paramPlaceholder === 'Liczba hostów' ? 'hosts' : 'nets';

    this.confirmAction.emit([action, [this.paramValue]]);
    this.validationError = false;
  }

  public removeParam(): void {
    this.isParam = false;
    this.paramValue = null;
    this.validationError = false;
  }

  public createOptimalParam(): void {
    this.isOptimalParam = true;
    this.subnetSizes = [];
    this.subnetValue = null;
    this.validationError = false;
  }

  public addSubnet(): void {
    if (
      this.subnetValue === null ||
      !Number.isInteger(this.subnetValue) ||
      this.subnetValue < 1 ||
      this.subnetValue > 65534
    ) {
      this.validationError = true;
      return;
    }

    this.subnetSizes = [...this.subnetSizes, this.subnetValue];

    this.subnetValue = null;
    this.validationError = false;
  }

  public confirmOptimalParam(): void {
    if (this.subnetSizes.length === 0) {
      this.validationError = true;
      return;
    }

    this.confirmAction.emit(['optimal', [...this.subnetSizes]]);

    this.validationError = false;
  }

  public removeOptimalParam(): void {
    this.isOptimalParam = false;
    this.subnetSizes = [];
    this.subnetValue = null;
    this.validationError = false;
  }
}
