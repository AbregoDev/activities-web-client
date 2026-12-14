import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Bars } from '@primeicons/angular/bars';
import { Button } from 'primeng/button';
import { Drawer } from 'primeng/drawer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Button, Drawer, Bars],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly menuOpen = signal(false);
}
