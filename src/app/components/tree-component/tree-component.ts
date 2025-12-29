import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FileService } from '../../service/file.service';
import { File } from '../../models/file';

@Component({
  selector: 'app-tree',
  standalone: true,
  imports: [TreeComponent, CommonModule],
  templateUrl: './tree.template.html',
  styleUrl: './tree.css'
})
export class TreeComponent {
  @Input() nodes: any[] = [];


  constructor(private fileService: FileService) {

  }

  async toggle(node: any, depth = 0) {
    node.expanded = !node.expanded;
    node.depth = depth;
    if (node.type !== 'directory') {
      this.openFile(node.path)
    } else {
      if (node.expanded && node.children.length === 0) {
        const children = await (window as any).electronAPI.listDirectory(node.path);
        node.children = children.map((c: any) => ({
          ...c,
          children: c.type === 'directory' ? [] : undefined,
          expanded: false,
          depth: depth + 1
        }));

        node.children.sort((a: TreeNode, b: TreeNode) =>
          a.type === b.type ? a.name.localeCompare(b.name) : a.type === 'directory' ? -1 : 1
        );
      }
    }
  }


  async openFile(path: string) {
    const result = await (window as any).electronAPI.readFile(path);
    if (result.success) {
      const file: File = { content: result.content, newContent: result.content, fileName: result.fileName, path: path }
      if (!this.fileService.files().some(f => f.path === file.path)) {
        this.fileService.files().push(file);
      }

      this.fileService.currentFile.set(file)
    } else {
      alert('Fehler: ' + result.error);
    }
  }



}
