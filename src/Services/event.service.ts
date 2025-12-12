import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EventService {

  constructor(private httpClient: HttpClient) { }
 
  GetAllEvents():Observable<any[]>{
    //envoi une requete https vers le fichier json
    return this.httpClient.get<Event[]>("http://localhost:3000/Events");

  }
AddEvent(x: Event): Observable<void> {
    return this.httpClient.post<void>('http://localhost:3000/Events', x);
  }  
  //get event by id
  GetEventsById(id : Event):Observable<any>{
    return this.httpClient.get<any>(`http://localhost:3000/Events/${id}`)
  }
  ///Update Member
    UpdateEvent(x:Event, id: string):Observable<void>{
      return this.httpClient.put<void>(`http://localhost:3000/Events/${id}`,x)
    }
}


