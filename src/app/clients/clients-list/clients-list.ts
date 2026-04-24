import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { Clients } from '../model/clients';
import { ClientsService } from '../clients.service';
import { ClientsEdit } from '../clients-edit/clients-edit';
import { DialogConfirmation } from '../../core/dialog-confirmation/dialog-confirmation';

@Component({
  selector: 'app-clients-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule
  ],
  templateUrl: './clients-list.html',
  styleUrl: './clients-list.scss'
})
export class ClientsList implements OnInit {

  dataSource = new MatTableDataSource<Clients>();
  displayedColumns: string[] = ['id', 'name', 'action'];

  constructor(
    private clientsService: ClientsService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadClients();
  }

  loadClients(): void {
    this.clientsService.getClients()
      .subscribe(clients => this.dataSource.data = clients);
  }

  createClients(): void {
    const dialogRef = this.dialog.open(ClientsEdit);
    dialogRef.afterClosed().subscribe(() => this.loadClients());
  }

  editClients(client: Clients): void {
    const dialogRef = this.dialog.open(ClientsEdit, {
      data: { client }
    });
    dialogRef.afterClosed().subscribe(() => this.loadClients());
  }

  deleteClients(client: Clients): void {
    const dialogRef = this.dialog.open(DialogConfirmation, {
      data: {
        title: 'Eliminar cliente',
        description: '¿Desea eliminar el cliente?'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.clientsService.deleteClients(client.id!)
          .subscribe(() => this.loadClients());
      }
    });
  }
}