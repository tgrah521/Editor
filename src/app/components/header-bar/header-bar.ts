import { Component } from '@angular/core';
import { TreeService } from '../../service/tree.service';

@Component({
  selector: 'app-header-bar',
  imports: [],
  templateUrl: './header-bar.html',
  styleUrl: './header-bar.scss',
})
export class HeaderBar {

  constructor(private treeService: TreeService) {

  }

  async openDirectory() {
    const rootPath = await (window as any).electronAPI.chooseDirectory();
    if (!rootPath) return;

    this.treeService.tree.set([{
      name: rootPath.split(/[\\/]/).pop(),
      path: rootPath,
      type: 'directory',
      expanded: false,
      children: []
    }])
  }
}
