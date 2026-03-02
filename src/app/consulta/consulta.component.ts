import { Component, inject, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { FlexLayoutModule } from '@angular/flex-layout';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatIcon } from "@angular/material/icon";
import { MatButton, MatButtonModule } from '@angular/material/button';
import { ClienteService } from '../cliente.service';
import { Cliente } from '../cadastro/cliente';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-consulta',
  imports: [MatInputModule, MatCardModule, FlexLayoutModule, FormsModule, MatTableModule, MatIcon, MatButtonModule, CommonModule],
  templateUrl: './consulta.component.html',
  styleUrl: './consulta.component.scss'
})
export class ConsultaComponent implements OnInit {

  _clienteService = inject(ClienteService);
  _router = inject(Router);
  listaClientes: Cliente[] = [];
  colunasTable = ['id', 'nome', 'email', 'dataNascimento', 'cpf', 'acoes'];
  pesquisa: string = '';


  ngOnInit() {
    this.listaClientes = this._clienteService.obtenerClientes();
  }


  pesquisar() {
    this.listaClientes = this._clienteService.pesquisarClientes(this.pesquisa);
  }

  preparaEditar(clienteId: string) {
    this._router.navigate([clienteId, 'editar']);
  }

}
