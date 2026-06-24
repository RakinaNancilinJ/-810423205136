# Notification System API Design

## 1. Get Notifications
Method: GET
Endpoint: /notifications

## 2. Create Notification
Method: POST
Endpoint: /notifications

## 3. Mark Notification as Read
Method: PUT
Endpoint: /notifications/{id}/read

## 4. Delete Notification
Method: DELETE
Endpoint: /notifications/{id}

## Authentication
Authorization: Bearer Token

## Real-Time Notifications
WebSocket is used for instant notifications.
(existing code...)

## 1. Get Notifications
Method: GET
Endpoint: /notifications

## 2. Create Notification
Method: POST
Endpoint: /notifications

## 3. Mark Notification as Read
Method: PUT
Endpoint: /notifications/{id}/read

## 4. Delete Notification
Method: DELETE
Endpoint: /notifications/{id}

## Authentication
Authorization: Bearer Token

## Real-Time Notifications
WebSocket is used for instant notifications.

## Stage 4

### Mark All Notifications as Read

Method: PUT

Endpoint:
/notifications/read-all

Request:
{
  "studentId": 101
}

Response:
{
  "message": "All notifications marked as read"
}

## Stage 5

### Shortcomings of Current Implementation

1. Notifications are sent sequentially, making the process very slow for 50,000 students.
2. If email sending fails for one student, the process may stop and affect remaining students.
3. There is no retry mechanism for failed notifications.
4. Email service delays can slow down the entire system.
5. The design is not scalable for large user volumes.

### Improved Design

- Store notification details in the database first.
- Publish notification jobs to a message queue (Kafka/RabbitMQ).
- Use multiple worker services to process notifications in parallel.
- Send emails and push notifications asynchronously.
- Retry failed notifications automatically.
- Move permanently failed jobs to a Dead Letter Queue (DLQ).

### Why DB Save and Email Should Not Happen Together

Database operations are fast and reliable, while email delivery depends on external services that may fail or be slow. Therefore, notification data should be saved first and email sending should happen asynchronously through worker services.

### Revised Java Pseudocode

```java
public class NotificationService {

    public void notifyAll(List<Long> studentIds, String message) {

        Long notificationId = createNotification(message);

        for (Long studentId : studentIds) {

            NotificationJob job = new NotificationJob(
                    notificationId,
                    studentId,
                    message
            );

            queue.publish(job);
        }
    }
}
```

```java
public class NotificationWorker {

    public void process(NotificationJob job) {

        try {

            saveToDatabase(job);

            sendEmail(job.getStudentId(), job.getMessage());

            pushToApp(job.getStudentId(), job.getMessage());

            markSuccess(job);

        } catch (Exception e) {

            retryQueue.publish(job);
        }
    }
}
```
