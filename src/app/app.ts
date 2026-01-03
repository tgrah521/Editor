import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './components/sidebar/sidebar.component'
import { FormsModule } from '@angular/forms';
import { HeaderBar } from "./components/header-bar/header-bar";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, SidebarComponent, SidebarComponent, HeaderBar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'test-routing';
}
