import { Component, EventEmitter, Input, OnInit, Output, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'cus-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
  standalone: false,
  encapsulation: ViewEncapsulation.None
})
export class ButtonComponent {
  @Input() label: string = 'Click';
  @Input() color: 'primary' | 'secondary' = 'primary';
  @Output() clickEvent: EventEmitter<void> = new EventEmitter<void>();
  onClick() {
    this.clickEvent.emit()
  }
}
