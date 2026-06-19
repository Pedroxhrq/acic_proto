import { HomeEmpregoPageModule } from './CadastroEmprego/home-emprego/home-emprego.module';
import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {  RouteReuseStrategy, Routes } from '@angular/router';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { InAppBrowser } from '@ionic-native/in-app-browser/ngx';
import { FirebaseInitService, initFirebase } from './firebase-init.service';



@NgModule({
  declarations: [AppComponent],
  entryComponents: [],
  imports: [BrowserModule, IonicModule.forRoot(), AppRoutingModule,HomeEmpregoPageModule],
  providers: [
    BrowserModule,
    AppRoutingModule,
    StatusBar,
    SplashScreen,
    FirebaseInitService,
    { provide: APP_INITIALIZER, useFactory: initFirebase, deps: [FirebaseInitService], multi: true },
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    InAppBrowser,
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
