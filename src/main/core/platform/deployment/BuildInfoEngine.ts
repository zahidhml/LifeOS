export class BuildInfoEngine {
  public static getBuildInfo(): Record<string, any> {
    return {
      platform: process.platform,
      arch: process.arch,
      env: process.env.NODE_ENV || "development",
      timestamp: new Date().toISOString(),
    };
  }
}
