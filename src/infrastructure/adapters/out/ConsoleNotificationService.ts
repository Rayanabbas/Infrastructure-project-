import { NotificationService } from "../../../domain/ports/out/NotificationService";

export class ConsoleNotificationService implements NotificationService {
  send(message: string): void {
    console.log("NOTIFICATION:", message);
  }
}
