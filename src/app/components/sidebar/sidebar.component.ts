import { Component, signal } from '@angular/core';
import { TreeComponent } from "../tree-component/tree-component";

@Component({
  selector: 'app-sidebar-component',
  standalone: true,
  imports: [TreeComponent],
  templateUrl: './sidebar.template.html'
})
export class SidebarComponent {

  tree = signal<TreeNode[] | null>(null)
  constructor() { }

  async loadRoot() {
    const rootPath = await (window as any).electronAPI.chooseDirectory();
    if (!rootPath) return;

    this.tree.set([{
      name: rootPath.split(/[\\/]/).pop(),
      path: rootPath,
      type: 'directory',
      expanded: false,
      children: []
    }]);
  }

  async toggle(node: TreeNode) {
    if (node.type !== 'directory') return;

    node.expanded = !node.expanded;

    if (node.expanded && node.children!.length === 0) {
      node.children = await (window as any).electronAPI.listDirectory(node.path);
      if (node.children) {
        console.log(node.children)
        node.children.sort((a: TreeNode, b: TreeNode) =>
          a.type === b.type ? a.name.localeCompare(b.name) : a.type === 'directory' ? -1 : 1
        );
      }
    }

  }

}
