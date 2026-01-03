import { Injectable, signal } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class TreeService {
    tree = signal<TreeNode[] | null>(null)
}