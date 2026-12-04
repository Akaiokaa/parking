export const HOURLY_RATE = 3;
export const DAILY_MAX = 20;
const GRACE_MINUTES = 30;
//test
export function parkingFee(minutes) {
	if (minutes <= 30) {
		return 0;
	}
	const hours = Math.ceil(minutes / 60);
	return hours * HOURLY_RATE;
}
