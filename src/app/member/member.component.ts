import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { member } from 'src/Modeles/Membre';
import { MemberService } from 'src/Services/member.service';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-member',
  templateUrl: './member.component.html',
  styleUrls: ['./member.component.css']
})
export class MemberComponent implements OnInit {
  dataSource: member[]=[]
  //injection de dependance permet d'injecté les services dans un composant ou dans un autre services 
  // consiste a créé une instance privé de services dans le composant lezem private [a consition que le services accepte d'etre injecté ]
  //Le contenuer d'instance dans angular s'occupe de créé et de fournir une seul instance de services 
  constructor(private MS:MemberService, private dialog:MatDialog){
  }
  fetch(){
    this.MS.GetAllMembers().subscribe((x)=>{
      this.dataSource = x;});
  }
  ngOnInit(){
    this.fetch();
  }
  delete(id: string) {
    // 1) ouvrir la boite de dialog 
    let dialogRef = this.dialog.open(ConfirmDialogComponent, {
     height: '200px',
    width: '300px',
});
    // 2) Attendre le click de user
    // 3) Si click = confirm => 
    dialogRef.afterClosed().subscribe((res) =>
    {
      if (res)
    this.MS.deleteMemberById(id).subscribe(() => {
    this.fetch();
  });
    })
}
   displayedColumns: string[] = ['id', 'cin', 'name', 'type', 'createDate', 'Actions'];
}
