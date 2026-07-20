import { Logger } from "../../core/Logger";

export abstract class BaseService {
  protected readonly serviceName: string;

  constructor(serviceName: string) {
    this.serviceName = serviceName;
  }

  protected logInfo(message: string): void {
    Logger.info(this.serviceName, message);
  }

  protected logError(error: Error | string): void {
    Logger.error(this.serviceName, error);
  }

  protected logWarn(message: string): void {
    Logger.warn(this.serviceName, message);
  }
}
