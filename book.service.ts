import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Book } from './book';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  constructor(private httpclientobj:HttpClient) 
  { }
  private apiurl:string = "http://localhost:3000/books";
  public insertbook(bookobj:Book)
  {
    let jdata = JSON.stringify(bookobj);
    return this.httpclientobj.post(this.apiurl,jdata);
  }
  public updatebook(bookobj:Book)
  {
    let jdata = JSON.stringify(bookobj);
    let url = this.apiurl+"/"+bookobj.id;
    return this.httpclientobj.put(url,jdata);
  }
  public removebook(id:number)
  {
    let url = this.apiurl + "/"+id;
    return this.httpclientobj.delete(url);
  }
  public selectall()
  {
    return this.httpclientobj.get<Book[]>(this.apiurl);
  }
  public selectbyid(id:number)
  {
    let url = this.apiurl + "/"+id;
    return this.httpclientobj.get<Book>(url);
  }
}
