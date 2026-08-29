import { haversineDistanceM } from "./geolocation.js";
import { getSiteState, markUnlocked } from "./stamp.js";
import { shouldFire, markFired } from "./cooldown.js";

/**
 * 현재 위치를 기준으로 미해금 장소를 판정하고, 아직 스탬프를 못 받은
 * 장소 중 가장 가까운 곳을 레이더 추적 대상으로 계산한다.
 */
export function evaluatePosition(mode, sites, progress, lat, lng) {
  const newlyUnlocked = [];
  let nearest = null;

  for (const site of sites) {
    const state = getSiteState(progress, site.id);
    const distanceM = haversineDistanceM(lat, lng, site.lat, site.lng);

    if (!state.unlocked && distanceM <= site.unlockRadiusM) {
      markUnlocked(mode, progress, site.id);
      if (shouldFire(mode, site.id)) {
        markFired(mode, site.id);
        newlyUnlocked.push(site);
      }
    }

    if (!state.stamped) {
      if (!nearest || distanceM < nearest.distanceM) {
        nearest = { site, distanceM };
      }
    }
  }

  return { newlyUnlocked, nearest };
}
