import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class WorldcupService {

  // Endereço base do nosso servidor backend
  private api = 'http://localhost:3000/api/worldcup';

  constructor(private http: HttpClient) {}

  // Pede pro servidor a lista de anos das Copas (1998 a 2022)
  getEditions() {
    return this.http.get<number[]>(`${this.api}/editions`);
  }

  // Busca todas as seleções que jogaram em um ano específico
  getTeams(year: number) {
    return this.http.get<any[]>(`${this.api}/teams/${year}`);
  }

  // Pega os detalhes de uma seleção (elenco, posição, etc.) usando o ID e o ano
  getTeam(id: number, year?: number) {
    const url = year ? `${this.api}/team/${id}/${year}` : `${this.api}/team/${id}`;
    return this.http.get<any>(url);
  }

  // Busca as estatísticas e informações de um jogador pelo nome (ou ID) e o ano da Copa
  getPlayer(id: number | string, year?: number) {
    const url = year ? `${this.api}/player/${id}/${year}` : `${this.api}/player/${id}`;
    return this.http.get<any>(url);
  }
}
