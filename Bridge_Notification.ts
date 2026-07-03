namespace WhatsAppBridgeNotifications {
  interface NotificationChannel {
    send(message: string): void;
  }

  class EmailChannel implements NotificationChannel {
    send(message: string): void {
      console.log(`[Email] Enviando notificacion: ${message}`);
    }
  }

  class SMSChannel implements NotificationChannel {
    send(message: string): void {
      console.log(`[SMS] Enviando notificacion: ${message}`);
    }
  }

  class PushNotificationChannel implements NotificationChannel {
    send(message: string): void {
      console.log(`[Push Notification] Enviando notificacion: ${message}`);
    }
  }

  class WhatsAppChannel implements NotificationChannel {
    send(message: string): void {
      console.log(`[WhatsApp] Enviando notificacion por WhatsApp: ${message}`);
    }
  }

  abstract class Notification {
    protected channel: NotificationChannel;

    constructor(channel: NotificationChannel) {
      this.channel = channel;
    }

    setChannel(channel: NotificationChannel): void {
      this.channel = channel;
    }

    abstract notify(message: string): void;
  }

  class AlertNotification extends Notification {
    notify(message: string): void {
      console.log("---> Notificación - Alerta");
      this.channel.send(message);
    }
  }

  class ReminderNotification extends Notification {
    notify(message: string): void {
      console.log("----> Notificación - Recordatorio");
      this.channel.send(message);
    }
  }

  function main(): void {
    const emailChannel = new EmailChannel();
    const smsChannel = new SMSChannel();
    const pushNotificationChannel = new PushNotificationChannel();
    const whatsAppChannel = new WhatsAppChannel();

    const alert = new AlertNotification(emailChannel);
    alert.notify("Se detecto un cambio importante en el horario de entrenamiento de natacion.");

    alert.setChannel(smsChannel);
    alert.notify("La practica de natacion iniciara en la alberca principal.");

    alert.setChannel(pushNotificationChannel);
    alert.notify("Revisa la rutina actualizada antes de entrar al agua.");

    alert.setChannel(whatsAppChannel);
    alert.notify("Cesar mando mensaje para confirmar si hoy van a entrenar natacion.");

    const reminder = new ReminderNotification(emailChannel);
    reminder.notify("Prepara goggles, gorra, toalla y botella de agua antes de ir a nadar.");

    reminder.setChannel(smsChannel);
    reminder.notify("Llega con tiempo para calentar antes del entrenamiento.");

    reminder.setChannel(pushNotificationChannel);
    reminder.notify("Consulta tu carril asignado antes de iniciar la sesion.");

    reminder.setChannel(whatsAppChannel);
    reminder.notify("Debes preguntarle a Cesar si hoy va a ir a entrenar.");
  }

  main();
}
