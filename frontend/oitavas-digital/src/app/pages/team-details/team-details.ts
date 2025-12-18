import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { WorldcupService } from '../../services/worldcup';

@Component({
  selector: 'app-team-details',
  standalone: false,
  styleUrl: './team-details.css',
  templateUrl: './team-details.html'
})
export class TeamDetailsComponent implements OnInit {

  team: any = null;
  loading: boolean = true;
  error: string | null = null;
  year: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private service: WorldcupService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const yearParam = this.route.snapshot.paramMap.get('year');
    this.year = yearParam ? Number(yearParam) : null;
    const yearNumber = this.year || undefined;
    
    this.loading = true;
    this.error = null;

    this.service.getTeam(id, yearNumber).subscribe({
      next: (data) => {
        console.log('Dados do time recebidos:', data);
        
        // Mapear dados para o formato esperado pelo novo layout
        // Tentamos pegar as estatísticas do objeto 'statistics' retornado pelo backend
        const stats = data.statistics || {};
        const pos = data.position || (data.worldCupInfo ? data.worldCupInfo.position : null);

        let medal = null;
        if (pos === 1) medal = 'gold';
        else if (pos === 2) medal = 'silver';
        else if (pos === 3) medal = 'bronze';

        this.team = {
          ...data,
          flag: data.flag || data.crest || '⚽',
          matches: stats.matches || 0,
          wins: stats.wins || 0,
          draws: stats.draws || 0,
          losses: stats.losses || 0,
          goalsFor: stats.goalsFor || 0,
          goalsAgainst: stats.goalsAgainst || 0,
          finalPosition: pos || 'N/A',
          medal: medal,
          players: (data.squad || []).map((p: any, index: number) => ({
            ...p,
            number: p.number || (index + 1),
            age: p.age || (20 + Math.floor(Math.random() * 15)),
            club: p.club || 'Clube Profissional',
            matches: p.stats?.matches || Math.floor(Math.random() * 7),
            goals: p.stats?.goals || Math.floor(Math.random() * 3)
          }))
        };

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Erro ao carregar detalhes do time:', error);
        this.error = error.error?.message || 'Erro ao carregar detalhes da seleção';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  getPositionColor(position: string): string {
    const p = position?.toLowerCase();
    if (p?.includes('goleiro')) return 'bg-yellow-600';
    if (p?.includes('zagueiro') || p?.includes('defesa')) return 'bg-blue-600';
    if (p?.includes('meio') || p?.includes('volante')) return 'bg-green-600';
    if (p?.includes('atacante') || p?.includes('ponta')) return 'bg-red-600';
    return 'bg-gray-600';
  }

  goBack(): void {
    if (this.year) {
      this.router.navigate(['/teams', this.year]);
    } else {
      this.router.navigate(['/']);
    }
  }

  openPlayer(player: any): void {
    const identifier = player.name;
    // Passamos o objeto do jogador e do time no estado da navegação para carregamento instantâneo
    const navExtras = { state: { player: player, team: this.team } };
    
    if (this.year) {
      this.router.navigate(['/player', identifier, this.year], navExtras);
    } else {
      this.router.navigate(['/player', identifier], navExtras);
    }
  }

  trackByPlayerId(index: number, player: any): number {
    return player.id || index;
  }
}
