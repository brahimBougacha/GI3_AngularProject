import { Component, Inject, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { EventService } from 'src/Services/event.service';

@Component({
  selector: 'app-event-create',
  templateUrl: './event-create.component.html',
  styleUrls: ['./event-create.component.css']
})
export class EventCreateComponent {
  form!:FormGroup;
  constructor(private ES:EventService, public dialogRef: MatDialogRef<EventCreateComponent>, @Inject (MAT_DIALOG_DATA) data:any ){
    if (data){
      this.ES.GetEventsById(data).subscribe((res)=>
      {
        this.form=new FormGroup({
          id:new FormControl(res.id),
          titre:new FormControl(res.titre),
          Date:new FormControl(res.Date),
          lieu:new FormControl(res.lieu)
        })
      })
    }
    else{
    this.form= new FormGroup({
        id: new FormControl(null, Validators.required),
        titre:new FormControl(null, Validators.required),
        Date:new FormControl(null, Validators.required),
        lieu:new FormControl(null, Validators.required),

      })}
    }
  save() {
        this.dialogRef.close(this.form.value);
    }
    close() {
        this.dialogRef.close();
    }
}
