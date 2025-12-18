import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { WorldcupService } from '../../services/worldcup';

@Component({
  selector: 'app-teams',
  standalone: false,
  styleUrl: './teams.css',
  templateUrl: './teams.html'
})
export class TeamsComponent implements OnInit {

  teams: any[] = [];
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
    this.year = Number(this.route.snapshot.paramMap.get('year'));
    
    this.loading = true;
    this.error = null;

    this.service.getTeams(this.year).subscribe({
      next: (data) => {
        console.log('Times recebidos:', data);
        const rawTeams = Array.isArray(data) ? data : [];
        
        // Mapear dados para o formato esperado pelo novo layout
        this.teams = rawTeams.map(team => {
          const stats = team.statistics || {};
          let medal = null;
          if (team.position === 1) medal = 'gold';
          else if (team.position === 2) medal = 'silver';
          else if (team.position === 3) medal = 'bronze';

          return {
            ...team,
            matches: stats.matches || 0,
            wins: stats.wins || 0,
            goalsFor: stats.goalsFor || 0,
            goalDifference: stats.goalDifference || 0,
            finalPosition: team.position || 'N/A',
            medal: medal,
            group: team.group || 'N/A'
          };
        });

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Erro ao carregar times:', error);
        this.error = error.error?.message || 'Erro ao carregar seleções';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  open(id: number): void {
    this.router.navigate(['/team', id, this.year]);
  }

  trackByTeamId(index: number, team: any): number {
    return team.id;
  }
}
