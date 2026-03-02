import { Injectable } from '@angular/core';
import type { Cliente } from './cadastro/cliente';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {

  static STORAGE_KEY = '_CLIENTES';

  constructor() { }


  salvar(cliente: Cliente) {
    this.buscarClientePorId(cliente.id || '') ? this.atualizar(cliente) : this.inserir(cliente);
  }

  private atualizar(cliente: Cliente) {
    const clientes = this.obtenerClientes();
    const index = clientes.findIndex(c => c.id === cliente.id);
    if (index !== -1) {
      clientes[index] = cliente;
      localStorage.setItem(ClienteService.STORAGE_KEY, JSON.stringify(clientes));
    }

  }
  private inserir(cliente: Cliente) {
    const clientes = this.obtenerClientes();
    clientes.push(cliente);
    localStorage.setItem(ClienteService.STORAGE_KEY, JSON.stringify(clientes));
  }

  obtenerClientes(): Cliente[] {
    const clientes = localStorage.getItem(ClienteService.STORAGE_KEY);
    if (clientes) {
      return JSON.parse(clientes);
    }

    localStorage.setItem(ClienteService.STORAGE_KEY, JSON.stringify([]));
    return [];
  }

  pesquisarClientes(nome: string): Cliente[] {
    const clientes = this.obtenerClientes();
    return clientes.filter(cliente => cliente.nome?.toLowerCase().includes(nome.toLowerCase()));
  }

  buscarClientePorId(id: string): Cliente | undefined {
    const clientes = this.obtenerClientes();
    return clientes.find(cliente => cliente.id === id);
  }
}
