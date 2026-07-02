import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';

// Custom structural-style attribute directive:
// usage: <div [appOverdueHighlight]="task.dueDate" [completed]="task.completed">
@Directive({
  selector: '[appOverdueHighlight]',
})
export class OverdueHighlightDirective implements OnChanges {
  @Input('appOverdueHighlight') dueDate!: string;
  @Input() completed = false;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(): void {
    const isOverdue = !this.completed && new Date(this.dueDate) < new Date();

    this.renderer.setStyle(
      this.el.nativeElement,
      'borderLeft',
      isOverdue ? '4px solid #dc2626' : '4px solid #4f46e5'
    );
    this.renderer.setStyle(
      this.el.nativeElement,
      'backgroundColor',
      isOverdue ? '#fef2f2' : '#ffffff'
    );
  }
}
