import { Component, inject, type OnInit } from '@angular/core';
import { FlexLayoutModule } from '@angular/flex-layout';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIcon } from "@angular/material/icon";
import { MatButtonModule } from '@angular/material/button';
import { Cliente } from './cliente';
import { ClienteService } from '../cliente.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-cadastro',
  imports: [FlexLayoutModule, MatCardModule, FormsModule, MatFormFieldModule, MatInputModule, MatIcon, MatButtonModule],
  templateUrl: './cadastro.component.html',
  styleUrl: './cadastro.component.scss'
})
export class CadastroComponent implements OnInit  {

  cliente: Cliente = Cliente.newCliente();
  _clienteService = inject(ClienteService);
  _route = inject(ActivatedRoute);
  rotaCadastro = this._route.snapshot.url[0].path === 'cadastro';

  ngOnInit() {
    const clienteId = this._route.snapshot.paramMap.get('id');
    if (clienteId) {
      const clienteEncontrado = this._clienteService.buscarClientePorId(clienteId);
      if (clienteEncontrado) {
        this.cliente = clienteEncontrado;
      }
    }
  }

  salvar() {
    this._clienteService.salvar(this.cliente);
      this.limpaFormulario();
  }

  limpaFormulario() {
    this.cliente = Cliente.newCliente();
  }

}
