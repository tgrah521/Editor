import { AfterViewInit, Component, computed, effect, ElementRef, NgZone, ViewChild } from '@angular/core';
import { FileService } from '../../service/file.service';
import * as monaco from 'monaco-editor';
import { File } from '../../models/file';

@Component({
  selector: 'app-editor-view-component',
  standalone: true,
  templateUrl: './editor-view.template.html'
})
export class EditorViewComponent {
  @ViewChild('editorContainer', { static: true }) editorContainer!: ElementRef<HTMLDivElement>;
  monacoEditor!: monaco.editor.IStandaloneCodeEditor;

  constructor(private fileService: FileService, private zone: NgZone) {
    effect(() => {
      const file = this.currentFile();
      if (!this.monacoEditor) return;

      const newContent = file?.newContent ?? '';
      if (this.monacoEditor.getValue() !== newContent) {
        this.monacoEditor.setValue(newContent);
      }
    });
    this.initialize()
  }

  currentFile = computed(() => { return this.fileService.currentFile() })
  allOpenedFiles = computed(() => { return this.fileService.files() })



  initialize() {
    const loader = document.createElement('script');
    loader.src = './assets/monaco/vs/loader.js';
    loader.onload = () => {
      // @ts-ignore
      require.config({ paths: { vs: './assets/monaco/vs' } });
      // @ts-ignore
      require(['vs/editor/editor.main'], () => {
        this.monacoEditor = monaco.editor.create(this.editorContainer.nativeElement, {
          value: '',
          language: 'typescript',
          automaticLayout: true,
          renderValidationDecorations: 'off'
        });

        monaco.editor.defineTheme('transparentTheme', {
          base: 'vs-dark',
          inherit: true,
          rules: [],
          colors: {
            'editor.background': '#00000000',
            'editor.foreground': '#7a02bf'
          }
        });

        this.monacoEditor.onDidChangeModelContent((event) => {
          this.zone.run(() => {
            this.currentFile()!.newContent = this.monacoEditor.getValue()
            this.fileService.currentFile.set(this.currentFile())
            this.fileService.setFileByPath(this.currentFile()!)
          });
        });

        this.monacoEditor.updateOptions({ theme: 'transparentTheme' });

        const initial = this.currentFile()?.newContent;
        if (initial) {
          this.monacoEditor.setValue(initial);
        }

      });
    };
    document.body.appendChild(loader);
  }



  async saveFile() {
    if (!this.monacoEditor) return;
    const content = this.monacoEditor.getValue();

    //const path = this.fileService.path;
    const path = this.currentFile()?.path;
    if (!path) return;

    const result = await (window as any).electronAPI.writeFile(path, content);
    if (result.success) {
      //this.fileService.setContent(content);
      this.currentFile()!.content = content
      alert('Datei gespeichert!');
    } else {
      alert('Fehler: ' + result.error);
    }

    //this.monacoEditor.setValue(this.fileService.content());
  }

  openFile(file: File) {
    //this.fileService.setPath(file.path)
    this.currentFile()!.newContent = this.monacoEditor.getValue()
    this.fileService.setFileByPath(this.currentFile()!)
    this.fileService.currentFile.set(file)
  }


  revertChanges() {
    const file = this.currentFile()
    if (file && file.content && file.newContent) {
      file.newContent = file.content;
      this.monacoEditor.setValue(file.newContent)
    }
    this.fileService.currentFile.set(file)
  }



  closeFile(path: string) {
    const files = this.fileService.files();
    const file: File | undefined = this.fileService.getFileBypath(path)
    const index = files.findIndex(f => f.path === path);
    if (index === -1) return;
    if (!file) return

    if (file.newContent !== file.content) {
      alert("Diese Datei wurde nicht gespeichert!")
      return
    }

    const newFiles = files.filter(f => f.path !== path);
    this.fileService.files.set(newFiles);

    let newCurrent = null;
    if (newFiles.length > 0) {
      newCurrent = index > 0 ? { ...newFiles[index - 1] } : { ...newFiles[0] };
    }
    this.fileService.currentFile.set(newCurrent);
  }



}
