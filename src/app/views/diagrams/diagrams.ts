import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';

interface Node {
  id: number;
  x: number;
  y: number;
  type: string;
  label: string;
}

interface Link {
  from: Node;
  to: Node;
}

@Component({
  selector: 'app-flowchart-editor',
  templateUrl: './diagrams.html',
  imports: [CommonModule, FormsModule],
  styleUrls: ['./diagrams.scss']
})
export class Diagrams implements OnInit {

  @ViewChild('canvas', { static: true }) canvas!: ElementRef;

  nodes: Node[] = [];
  links: Link[] = [];
  nodeCounter = 0;

  draggedNode: Node | null = null;
  offsetX = 0;
  offsetY = 0;

  connectingNode: Node | null = null;

  ngOnInit() {}

  addNode(type: string) {
    const labels: any = { start: 'Start', process: 'Process', decision: 'Decision', end: 'End' };
    const node: Node = {
      id: this.nodeCounter++,
      x: 100 + this.nodeCounter * 20,
      y: 100 + this.nodeCounter * 20,
      type,
      label: labels[type] || 'Node'
    };
    this.nodes.push(node);
  }

  startDrag(event: MouseEvent, node: Node) {
    event.stopPropagation();
    this.draggedNode = node;
    this.offsetX = event.offsetX;
    this.offsetY = event.offsetY;

    document.addEventListener('mousemove', this.onDrag);
    document.addEventListener('mouseup', this.endDrag);
  }

  onDrag = (event: MouseEvent) => {
    if (this.draggedNode) {
      this.draggedNode.x = event.clientX - this.offsetX;
      this.draggedNode.y = event.clientY - this.offsetY;
    }
  }

  endDrag = () => {
    this.draggedNode = null;
    document.removeEventListener('mousemove', this.onDrag);
    document.removeEventListener('mouseup', this.endDrag);
  }

  startConnection(node: Node, event: MouseEvent) {
    event.stopPropagation();
    if (!this.connectingNode) {
      this.connectingNode = node;
    } else {
      if (this.connectingNode !== node) {
        this.links.push({ from: this.connectingNode, to: node });
      }
      this.connectingNode = null;
    }
  }

  canvasMouseDown(event: MouseEvent) {
    this.connectingNode = null;
  }

  save() {
    const data = {
      nodes: this.nodes,
      links: this.links.map(l => ({ from: l.from.id, to: l.to.id }))
    };
    localStorage.setItem('diagram', JSON.stringify(data));
    alert('Diagram saved!');
  }
  handleConnect(node: Node, event: MouseEvent) {
  event.stopPropagation(); // prevent starting drag

  if (!this.connectingNode) {
    this.connectingNode = node;
    console.log('Connecting started from node:', node.label);
  } else {
    if (this.connectingNode !== node) {
      // Add link
      this.links.push({ from: this.connectingNode, to: node });
      console.log(`Link created: ${this.connectingNode.label} -> ${node.label}`);
    }
    this.connectingNode = null;
  }
}

  load() {
    const data = localStorage.getItem('diagram');
    if (data) {
      const parsed = JSON.parse(data);
      this.nodes = parsed.nodes;
      // Map links back to node objects
      this.links = parsed.links.map((l: any) => ({
        from: this.nodes.find((n: any) => n.id === l.from),
        to: this.nodes.find((n: any) => n.id === l.to)
      }));
    }
  }
}
