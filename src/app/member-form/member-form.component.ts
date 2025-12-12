import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MemberService } from 'src/Services/member.service';

@Component({
  selector: 'app-member-form',
  templateUrl: './member-form.component.html',
  styleUrls: ['./member-form.component.css']
})
export class MemberFormComponent implements OnInit {
  form!:FormGroup;
  constructor(private MS:MemberService , private router: Router, private activatedRoute:ActivatedRoute){}
  ngOnInit(){
    //1) recupperer le route actif
    const idcourant = this.activatedRoute.snapshot.params['id']
    //2) chercher id 
    if (idcourant){
      // si id existe => edit
      this.MS.GetMmemberById(idcourant).subscribe((a)=>{
      this.form= new FormGroup({
      cin: new FormControl(a.cin, Validators.required),
      name:new FormControl(a.name, Validators.required),
      type:new FormControl(a.type, Validators.required),
    })
      })
    } else {
    // sinon ==> create 
    this.form= new FormGroup({
      cin: new FormControl(null, Validators.required),
      name:new FormControl(null, Validators.required),
      type:new FormControl(null, Validators.required),
    })
  }

  }
  onsub(){
    const idcourant = this.activatedRoute.snapshot.params['id']
    if (idcourant){
      this.MS.updateMember(idcourant, this.form.value).subscribe(()=>{ this.router.navigate(['']) })
    }
    else {
    //récuperation des données:!!!
    console.log(this.form.value)
    const x = {...this.form.value,
      createDate:(new Date()).toISOString()}
    // appeler la fonction du service 
    // => injection de dépendence
    this.MS.addMember(x).subscribe(()=>{
      //redirection 
      this.router.navigate(['/']);
    })
  }
}
}
