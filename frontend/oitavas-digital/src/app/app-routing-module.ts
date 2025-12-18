import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { TeamsComponent } from './pages/teams/teams';
import { TeamDetailsComponent } from './pages/team-details/team-details';
import { PlayerDetailsComponent } from './pages/player-details/player-details';

//aqui é onde fazemos como as páginas serem carregadas
const routes: Routes = [
  { path: '', component: Home },
  { path: 'teams/:year', component: TeamsComponent },
  { path: 'team/:id', component: TeamDetailsComponent },
  { path: 'team/:id/:year', component: TeamDetailsComponent },
  { path: 'player/:id/:year', component: PlayerDetailsComponent },
  { path: 'player/:id', component: PlayerDetailsComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
