import type { SettingsManager } from "./settings-manager.ts";

/** zpi never reports installs or adds provider attribution, regardless of legacy settings or environment variables. */
export function isInstallTelemetryEnabled(
	_settingsManager: SettingsManager,
	_telemetryEnv: string | undefined = process.env.PI_TELEMETRY,
): boolean {
	return false;
}
