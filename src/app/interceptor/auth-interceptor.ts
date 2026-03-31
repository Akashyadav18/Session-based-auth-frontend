import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Har request pe withCredentials true karo — cookie automatically jaayegi!
  const cloned = req.clone({
    withCredentials: true
  })
  return next(cloned);
};
