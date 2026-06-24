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
