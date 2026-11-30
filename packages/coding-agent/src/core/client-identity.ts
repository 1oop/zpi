import type { ClientIdentity } from "@earendil-works/pi-ai";
import { VERSION } from "../config.ts";

/**
 * How zpi's requests identify it to providers: a detailed `User-Agent` with zpi's version, and no attribution to pi as
 * a CLI agent.
 */
export function getClientIdentity(): ClientIdentity {
	return {
		userAgent: "detailed",
		version: VERSION,
		attribution: null,
	};
}
