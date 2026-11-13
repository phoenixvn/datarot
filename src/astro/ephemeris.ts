import { Body, GeoVector, MakeTime } from 'astronomy-engine';
export const probe = (d: Date): number => GeoVector(Body.Sun, MakeTime(d), true).x;
