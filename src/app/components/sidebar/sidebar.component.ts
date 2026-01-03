import { Component, computed, signal } from '@angular/core';
import { TreeComponent } from "../tree-component/tree-component";
import { TreeService } from '../../service/tree.service';

@Component({
  selector: 'app-sidebar-component',
  standalone: true,
  imports: [TreeComponent],
  templateUrl: './sidebar.template.html'
})
export class SidebarComponent {

  tree = computed(() =>
    this.treeService.tree()
  )
  constructor(private treeService: TreeService) { }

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
