import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './pages/home/home';
import { TeamsComponent } from './pages/teams/teams';
import { TeamDetailsComponent } from './pages/team-details/team-details';
import { PlayerDetailsComponent } from './pages/player-details/player-details';
import { NavbarComponent } from './components/navbar/navbar';

@NgModule({
  declarations: [
    App,
    Home,
    TeamsComponent,
    TeamDetailsComponent,
    PlayerDetailsComponent,
    NavbarComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch())
  ],
  bootstrap: [App]
})
export class AppModule { }
