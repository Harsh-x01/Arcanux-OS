// ARCANUX OS - Notification System

class NotificationSystem {
    constructor() {
        this.container = document.getElementById('notifications-container');
        this.notifications = [];
        this.idCounter = 0;
    }

    add({ message, duration = 4000 }) {
        const settings = Utils.storage.get('settings', { notifications: true });
        if (!settings.notifications) return;

        const id = this.idCounter++;
        const notification = this.create(id, message);

        this.container.appendChild(notification);
        this.notifications.push({ id, element: notification });

        // Auto-dismiss
        if (duration > 0) {
            setTimeout(() => {
                this.remove(id);
            }, duration);
        }
    }

    create(id, message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.dataset.notificationId = id;

        const messageEl = document.createElement('div');
        messageEl.textContent = message;

        const closeBtn = document.createElement('button');
        closeBtn.className = 'notification-close';
        closeBtn.textContent = '×';
        closeBtn.addEventListener('click', () => {
            this.remove(id);
        });

        notification.appendChild(messageEl);
        notification.appendChild(closeBtn);

        return notification;
    }

    remove(id) {
        const notification = this.notifications.find(n => n.id === id);
        if (notification) {
            notification.element.style.opacity = '0';
            notification.element.style.transform = 'translateX(100%)';

            setTimeout(() => {
                notification.element.remove();
                this.notifications = this.notifications.filter(n => n.id !== id);
            }, 300);
        }
    }

    clear() {
        this.notifications.forEach(n => {
            n.element.remove();
        });
        this.notifications = [];
    }
}
