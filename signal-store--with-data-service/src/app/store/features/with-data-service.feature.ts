import { HttpErrorResponse } from '@angular/common/http';
import { inject, ProviderToken } from '@angular/core';
import {
  patchState,
  signalStoreFeature,
  withMethods,
  withState,
} from '@ngrx/signals';
import { catchError, finalize, Observable, of, switchMap } from 'rxjs';

export function withDataService<Data, Service>(
  serviceToken: ProviderToken<Service>,
  getData$: (service: Service) => Observable<Data>,
  initialData: Data = undefined as Data
) {
  const initialState: {
    data: Data;
    loading: boolean;
    error: HttpErrorResponse | null;
  } = {
    data: initialData,
    loading: false,
    error: null,
  };

  return signalStoreFeature(
    withState(initialState),
    withMethods((store, service = inject(serviceToken)) => ({
      execute: (execute$: () => Observable<unknown>) => {
        patchState(store, { loading: true, error: null });
        execute$()
          .pipe(
            switchMap(() => getData$(service)),
            catchError((error) => {
              console.error(error);
              patchState(store, { error: error as HttpErrorResponse });
              return of(undefined);
            }),
            finalize(() => patchState(store, { loading: false }))
          )
          .subscribe((data) => patchState(store, { data }));
      },
    }))
  );
}
