import { homedir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { APP_NAME, APP_TITLE, CONFIG_DIR_NAME, ENV_AGENT_DIR, ENV_SESSION_DIR, getAgentDir } from "../src/config.ts";
import { SettingsManager } from "../src/core/settings-manager.ts";
import { isInstallTelemetryEnabled } from "../src/core/telemetry.ts";
import { piWordmark, supportsPiLogo } from "../src/modes/interactive/components/pi-logo.ts";
import { initTheme } from "../src/modes/interactive/theme/theme.ts";

describe("zpi distribution", () => {
	it("uses zpi branding while retaining pi configuration paths and environment variables", () => {
		const previousAgentDir = process.env[ENV_AGENT_DIR];
		delete process.env[ENV_AGENT_DIR];
		try {
			expect(APP_NAME).toBe("zpi");
			expect(APP_TITLE).toBe("zpi");
			expect(CONFIG_DIR_NAME).toBe(".pi");
			expect(ENV_AGENT_DIR).toBe("PI_CODING_AGENT_DIR");
			expect(ENV_SESSION_DIR).toBe("PI_CODING_AGENT_SESSION_DIR");
			expect(getAgentDir()).toBe(join(homedir(), ".pi", "agent"));
		} finally {
			if (previousAgentDir === undefined) delete process.env[ENV_AGENT_DIR];
			else process.env[ENV_AGENT_DIR] = previousAgentDir;
		}
	});

	it("uses the zpi wordmark instead of the pi logo", () => {
		initTheme("dark");
		expect(supportsPiLogo()).toBe(false);
		expect(piWordmark()).toContain("zpi");
	});

	it("cannot enable install telemetry through settings or the environment", () => {
		const settings = SettingsManager.inMemory();
		settings.setEnableInstallTelemetry(true);

		expect(settings.getEnableInstallTelemetry()).toBe(true);
		expect(isInstallTelemetryEnabled(settings)).toBe(false);
		expect(isInstallTelemetryEnabled(settings, "1")).toBe(false);
	});
});
