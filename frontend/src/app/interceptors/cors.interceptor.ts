import { HttpInterceptorFn } from '@angular/common/http';

export const corsInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('Making request to:', req.url);
  
  // Pour les requêtes vers localhost:8082, essayer différentes stratégies
  if (req.url.includes('localhost:8082')) {
    console.log('API request detected, adding CORS headers if needed');
    
    const modifiedReq = req.clone({
      headers: req.headers
        .set('Accept', 'application/json')
        .set('Content-Type', 'application/json')
    });
    
    return next(modifiedReq);
  }
  
  return next(req);
};
