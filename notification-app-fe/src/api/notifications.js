const BASE_URL = "http://4.224.186.213/evaluation-service/notifications";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMzAzMDMxMjQwMzE1QHBhcnVsdW5pdmVyc2l0eS5hYy5pbiIsImV4cCI6MTc4MjgxMDU1MCwiaWF0IjoxNzgyODA5NjUwLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiODhlNjk5MjktNmZiMy00M2EzLTliZGYtNWVlYjk5N2Q4ZDczIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiY2hlbWJldGkgZ25hbmVzd2FyIiwic3ViIjoiZWMzNzBhYTgtMzRjNi00YjI1LTk5MmQtMDg2NGI5MDkyYjE0In0sImVtYWlsIjoiMjMwMzAzMTI0MDMxNUBwYXJ1bHVuaXZlcnNpdHkuYWMuaW4iLCJuYW1lIjoiY2hlbWJldGkgZ25hbmVzd2FyIiwicm9sbE5vIjoiMjMwMzAzMTI0MDMxNSIsImFjY2Vzc0NvZGUiOiJjSnFhRUIiLCJjbGllbnRJRCI6ImVjMzcwYWE4LTM0YzYtNGIyNS05OTJkLTA4NjRiOTA5MmIxNCIsImNsaWVudFNlY3JldCI6Imp6UXFaY0NHUlB6Z3Bmc3AifQ.EVSY1cMwaJzBPLrEKVSsyAyaOYry1QOQTIOg2raAz9o";

export async function fetchNotifications(
  page = 1,
  limit = 10,
  notificationType = ""
) {
  try {
    let url = `${BASE_URL}?page=${page}&limit=${limit}`;

    if (notificationType) {
      url += `&notification_type=${notificationType}`;
    }

    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch notifications");
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    return { notifications: [] };
  }
}