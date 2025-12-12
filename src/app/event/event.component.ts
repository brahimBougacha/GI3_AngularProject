import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { EventService } from 'src/Services/event.service';
import { EventCreateComponent } from '../event-create/event-create.component';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Subscriber } from 'rxjs';
@Component({
  selector: 'app-event',
  templateUrl: './event.component.html',
  styleUrls: ['./event.component.css']
})

export class EventComponent implements AfterViewInit{
  displayedColumns: string[] = ['id', 'titre',  'Date', 'lieu', 'Actions'];
  dataSource: MatTableDataSource<any>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private ES:EventService, private dialog:MatDialog ) {
    // Assign the data to the data source for the table to render
    this.dataSource = new MatTableDataSource();
  }
  ngAfterViewInit() {
    this.ES.GetAllEvents().subscribe((res)=>{
      this.dataSource.data= res
    })
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  open(){
    //lancer la boite 
    const dialogRef = this.dialog.open(EventCreateComponent)
    dialogRef.afterClosed().subscribe((data)=>{
      this.ES.AddEvent(data).subscribe(()=>{
         this.ES.GetAllEvents().subscribe((res)=>{
        this.dataSource.data=res
         });

      });
    
        })
  }
  openid(id: string){
    //lancer la boite et envoyer le donné
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data=id
    const dialogRef= this.dialog.open(EventCreateComponent, dialogConfig);
  
    dialogRef.afterClosed().subscribe((data)=>{
      this.ES.UpdateEvent(data,id).subscribe(()=>{
         this.ES.GetAllEvents().subscribe((res)=>{
        this.dataSource.data=res
         });

      });

  })

  }
}
