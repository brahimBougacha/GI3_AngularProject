import { HttpClient } from '@angular/common/http';
import { EnvironmentInjector, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { member } from 'src/Modeles/Membre';

@Injectable({
  providedIn: 'root'
})
export class MemberService {

  constructor(private httpClient: HttpClient) { }
 
  GetAllMembers():Observable<any[]>{
    //envoi une requete https vers le fichier json
    return this.httpClient.get<member[]>("http://localhost:3000/members");

  }
  addMember(x : member):Observable<void>{
    return this.httpClient.post<void> ('http://localhost:3000/members', x);

  }
  // Delete member by id
  deleteMemberById(id: string): Observable<void> {
  return this.httpClient.delete<void>(`http://localhost:3000/members/${id}`);
}
// Get member by id
  GetMmemberById(id: number): Observable<member>{
    return this.httpClient.get<member>(`http://localhost:3000/members/${id}`)
  }
  ///Update Member
  updateMember(id: string, x:member):Observable<void>{
    return this.httpClient.put<void>(`http://localhost:3000/members/${id}`,x)
  }
}
