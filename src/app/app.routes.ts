import { Routes } from '@angular/router';
import { EditorViewComponent } from './components/editor-view/editor-view.component';

export const routes: Routes = [
  { path: '', redirectTo: 'editorView', pathMatch: 'full' },
  { path: 'editorView', component: EditorViewComponent },
];
