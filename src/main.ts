import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';

// USED FOR STANDALONE COMPONENTS
//bootstrapApplication(AppModule).catch((err) => console.error(err));

platformBrowserDynamic().bootstrapModule(AppModule);