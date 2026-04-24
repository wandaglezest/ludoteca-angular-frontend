import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import { Clients } from '../model/clients';
import { ClientsService } from '../clients.service';

@Component({
  selector: 'app-clients-edit',
  standalone: true,
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDialogModule
  ],
  templateUrl: './clients-edit.html',
  styleUrl: './clients-edit.scss'
})
export class ClientsEdit implements OnInit {

  client!: Clients;

  constructor(
    private dialogRef: MatDialogRef<ClientsEdit>,
    private clientsService: ClientsService,
    @Inject(MAT_DIALOG_DATA) public data: { client?: Clients }
  ) {}

  ngOnInit(): void {
    this.client = this.data?.client
      ? { ...this.data.client }
      : { name: '' };
  }

  onSave(): void {
    this.clientsService.saveClients(this.client)
      .subscribe(() => this.dialogRef.close());
  }

  onClose(): void {
    this.dialogRef.close();
  }
}
