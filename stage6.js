const axios = require("axios");

const priorityMap = {
Placement: 3,
Result: 2,
Event: 1
};

async function getNotifications() {
const response = await axios.get(
"http://4.224.186.213/evaluation-service/notifications",
{
headers: {
Authorization: "Bearer YOUR_TOKEN"
}
}
);

const notifications = response.data.notifications;

const unread = notifications.filter(
    n => !n.isRead
);

unread.sort((a, b) => {
    const priorityDiff =
        priorityMap[b.Type] -
        priorityMap[a.Type];

    if (priorityDiff !== 0) {
        return priorityDiff;
    }

    return new Date(b.Timestamp) -
           new Date(a.Timestamp);
});

const top10 = unread.slice(0, 10);

console.log("TOP 10 PRIORITY NOTIFICATIONS");

top10.forEach((n, index) => {
    console.log(
        `${index + 1}. ${n.Type} | ${n.Message} | ${n.Timestamp}`
    );
});

}

getNotifications();
