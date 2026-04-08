import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
    vus: 10,
    duration: '30s',
};

export default function () {
    const res = http.get('https://www.saucedemo.com');
    
    check(res, {
        'status is 200': (r) => r.status === 200,
        'page loaded successfully': (r) => r.body.includes('Swag Labs'),
        'response time < 2000ms': (r) => r.timings.duration < 2000,
    });
    
    sleep(1);
}