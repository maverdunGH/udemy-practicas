import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

const urlBase = 'https://api.openweathermap.org/data/2.5/weather';
const appId = 'a8078f2f19cd91e350594b6f7aa20216';
@Injectable({
  providedIn: 'root'
})
export class TemperaturaService {

  constructor(private http: HttpClient) { }

  getEstadoTiempo(ciudad: String, codigo: String){
    const url = `${ urlBase }?q=${ ciudad },${ codigo }&appId=${ appId }`;
    return this.http.get(url);
  }
}
