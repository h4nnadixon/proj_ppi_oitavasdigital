import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { WorldcupService } from '../../services/worldcup';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  
  editions: any[] = [];

  private editionMetadata: { [key: number]: any } = {
    1998: { host: 'França', winner: 'França', flag: '🇫🇷' },
    2002: { host: 'Coreia/Japão', winner: 'Brasil', flag: '🇰🇷🇯🇵' },
    2006: { host: 'Alemanha', winner: 'Itália', flag: '🇩🇪' },
    2010: { host: 'África do Sul', winner: 'Espanha', flag: '🇿🇦' },
    2014: { host: 'Brasil', winner: 'Alemanha', flag: '🇧🇷' },
    2018: { host: 'Rússia', winner: 'França', flag: '🇷🇺' },
    2022: { host: 'Catar', winner: 'Argentina', flag: '🇶🇦' }
  };

  constructor(
    private service: WorldcupService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.service.getEditions().subscribe({
      next: (data: any) => {
        let years: number[] = [];
        
        if (Array.isArray(data)) {
          years = [...data];
        } else if (data && Array.isArray(data.data)) {
          years = [...data.data];
        } else if (data && typeof data === 'object') {
          years = Object.values(data).filter(v => typeof v === 'number') as number[];
        }

        // Transformar anos em objetos com metadados
        this.editions = years.map(year => ({
          year,
          ...(this.editionMetadata[year] || { host: 'Desconhecido', winner: 'N/A', flag: '⚽' })
        }));
        
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Erro ao carregar edições:', error);
      }
    });
  }

  selectEdition(year: number): void {
    this.router.navigate(['/teams', year]);
  }

  go(year: number | string): void {
    if (year && year !== '') {
      this.router.navigate(['/teams', year]);
    }
  }
}
