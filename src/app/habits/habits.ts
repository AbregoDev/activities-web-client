import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-habits',
  template: '<h2>Habits</h2>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Habits {}
