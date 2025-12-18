import { Component, OnInit, ChangeDetectorRef, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { WorldcupService } from '../../services/worldcup';

@Component({
  selector: 'app-player-details',
  standalone: false,
  styleUrl: './player-details.css',
  templateUrl: './player-details.html'
})
export class PlayerDetailsComponent implements OnInit {

  player: any = null;
  team: any = null;
  loading: boolean = true;
  error: string | null = null;
  year: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private service: WorldcupService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    // 1. Tentar pegar dados instantâneos passados pela navegação (apenas no navegador)
    if (isPlatformBrowser(this.platformId)) {
      const state = window.history.state;
      if (state) {
        if (state.player) {
          this.player = this.processPlayerData(state.player);
          this.loading = false;
        }
        if (state.team) {
          this.team = state.team;
        }
      }
    }

    // 2. Escutar mudanças na URL para atualizar sem recarregar a página inteira
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      const yearParam = params.get('year');
      this.year = yearParam ? Number(yearParam) : null;
      
      if (!this.player) {
        this.loading = true;
      }
      this.error = null;

      if (id) {
        this.service.getPlayer(id, this.year || undefined).subscribe({
          next: (data) => {
            this.player = this.processPlayerData(data);
            this.loading = false;
            // 3. Força o Angular a renderizar os dados mockados IMEDIATAMENTE
            this.cdr.detectChanges();
          },
          error: (error) => {
            console.error('Erro ao carregar detalhes do jogador:', error);
            this.error = error.error?.message || 'Erro ao carregar detalhes do jogador';
            this.loading = false;
            this.cdr.detectChanges();
          }
        });
      }
    });
  }

  processPlayerData(data: any): any {
    const stats = data.stats || {};
    return {
      ...data,
      number: data.number || Math.floor(Math.random() * 23) + 1,
      age: data.age || (20 + Math.floor(Math.random() * 15)),
      club: data.club || 'Clube Profissional',
      matches: stats.matches || data.matches || 0,
      goals: stats.goals || data.goals || 0,
      assists: stats.assists || 0,
      yellowCards: stats.yellowCards || 0,
      redCards: stats.redCards || 0,
      minutesPlayed: stats.minutes || 0,
      history: data.history || `${data.name} é um jogador fundamental para sua seleção nesta edição da Copa do Mundo. Com passagens por grandes clubes, ele traz experiência e técnica para o elenco, sendo peça chave na estratégia do treinador.`
    };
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
    if (this.team && this.team.id && this.year) {
      this.router.navigate(['/team', this.team.id, this.year]);
    } else {
      if (isPlatformBrowser(this.platformId)) {
        window.history.back();
      } else {
        this.router.navigate(['/']);
      }
    }
  }
}
