import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import {
  Check,
  Copy,
  History,
  LayoutDashboard,
  Link,
  LoaderCircle,
  LogOut,
  LucideAngularModule,
  Menu,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserRound,
  Wallet,
  X,
} from 'lucide-angular';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    importProvidersFrom(
      LucideAngularModule.pick({
        Check,
        Copy,
        History,
        LayoutDashboard,
        Link,
        LoaderCircle,
        LogOut,
        Menu,
        ShieldCheck,
        Smartphone,
        Sparkles,
        UserRound,
        Wallet,
        X,
      }),
    ),
    provideRouter(routes),
  ],
};
