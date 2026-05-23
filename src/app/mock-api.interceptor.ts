import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';

const MOCK_CREDENTIALS = [
  { userName: 'Charan', maskedValue: '1234-5678-9012', userID: '298347' },
  // { userName: 'Ramya', maskedValue: '9876-5432-1098', userID: '298348' },
  // { userName: 'Arjun', maskedValue: '1111-2222-3333', userID: '298349' },
];

export const mockApiInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.url === '/api/credentials' && req.method === 'GET') {
    return of(new HttpResponse({ status: 200, body: MOCK_CREDENTIALS }));
  }
  return next(req);
};
