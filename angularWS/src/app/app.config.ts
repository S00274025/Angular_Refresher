import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { errorInterceptor } from './core/interceptors/error.interceptor';
import { AuthInterceptor } from './core/interceptors/interceptors-interceptor';

export const AppConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([errorInterceptor])),
     provideHttpClient(withInterceptors([errorInterceptor, AuthInterceptor])),
  ],
};

export function AppComponent(AppComponent: any, appConfig: ApplicationConfig) {
  throw new Error('Function not implemented.');
}
