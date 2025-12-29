import { Injectable, signal } from '@angular/core';
import { File } from '../models/file';

@Injectable({ providedIn: 'root' })
export class FileService {

  files = signal<File[]>([]);
  currentFile = signal<File | null>(null)
  getFilesByName(path: string): File[] {
    return this.files().filter(f => f.path === path);
  }

  getFileBypath(path: string): File | undefined {
    return this.files().find(f => f.path === path);
  }

  setFileByPath(file: File) {
    const files = this.files().map(f => {
      if (f.path === file.path) {
        return file;
      }
      return f;
    });
    this.files.set(files)
  }

}
