import { Injectable } from '@angular/core';
import * as firebase from 'firebase';

interface FirebaseClientConfig {
  apiKey: string;
  authDomain: string;
  databaseURL: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
}

@Injectable()
export class FirebaseInitService {
  private readonly configUrl = 'assets/firebase-config.json';

  load(): Promise<void> {
    return new Promise<void>((resolve, reject) => {
      const request = new XMLHttpRequest();

      request.open('GET', this.configUrl, true);
      request.onreadystatechange = () => {
        if (request.readyState !== 4) {
          return;
        }

        const hasLocalFileResponse = request.status === 0 && request.responseText;
        const hasHttpResponse = request.status >= 200 && request.status < 300;

        if (!hasLocalFileResponse && !hasHttpResponse) {
          reject(new Error(this.missingConfigMessage()));
          return;
        }

        try {
          const config = JSON.parse(request.responseText) as FirebaseClientConfig;
          this.validateConfig(config);

          if (!firebase.apps.length) {
            firebase.initializeApp(config);
          }

          resolve();
        } catch (error) {
          reject(error);
        }
      };
      request.onerror = () => reject(new Error(this.missingConfigMessage()));
      request.send();
    });
  }

  private validateConfig(config: FirebaseClientConfig) {
    const requiredKeys = [
      'apiKey',
      'authDomain',
      'databaseURL',
      'projectId',
      'storageBucket',
      'messagingSenderId'
    ];
    const missingKeys = requiredKeys.filter(key => !config[key]);

    if (missingKeys.length) {
      throw new Error(`Missing Firebase config values: ${missingKeys.join(', ')}`);
    }
  }

  private missingConfigMessage() {
    return 'Firebase config not found. Copy src/assets/firebase-config.example.json to src/assets/firebase-config.json and fill it locally.';
  }
}

export function initFirebase(service: FirebaseInitService): () => Promise<void> {
  return () => service.load();
}
