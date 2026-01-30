
import { APP_CONFIG } from '../constants';

export const getPKTTime = () => {
  const now = new Date();
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  return new Date(utc + (3600000 * APP_CONFIG.PKT_OFFSET));
};

export const getNextSundayNoon = () => {
  const pkt = getPKTTime();
  const nextSunday = new Date(pkt);
  nextSunday.setDate(pkt.getDate() + (7 - pkt.getDay()) % 7);
  nextSunday.setHours(12, 0, 0, 0);
  
  // If it's already past noon on Sunday, move to next Sunday
  if (pkt > nextSunday) {
    nextSunday.setDate(nextSunday.getDate() + 7);
  }
  
  return nextSunday;
};

export const formatTimeRemaining = (ms: number) => {
  const seconds = Math.floor((ms / 1000) % 60);
  const minutes = Math.floor((ms / 1000 / 60) % 60);
  const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
  const days = Math.floor(ms / (1000 * 60 * 60 * 24));

  return {
    days: days.toString().padStart(2, '0'),
    hours: hours.toString().padStart(2, '0'),
    minutes: minutes.toString().padStart(2, '0'),
    seconds: seconds.toString().padStart(2, '0')
  };
};
