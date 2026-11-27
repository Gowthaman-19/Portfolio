
const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

const TOKEN_KEY = "portfolio_admin_token";

// Login admin
export async function adminLogin(email, password) {
  const response = await fetch(`${API_URL}/api/admin/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Login failed");
  }

  sessionStorage.setItem(TOKEN_KEY, data.token);

  return data.admin;
}

// Get stored token
export function getAdminToken() {
  return sessionStorage.getItem(TOKEN_KEY);
}

// Check admin authentication
export async function verifyAdmin() {
  const token = getAdminToken();

  if (!token) {
    return null;
  }

  const response = await fetch(`${API_URL}/api/admin/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    adminLogout();
    return null;
  }

  const data = await response.json();
  return data.admin;
}

// Fetch all messages
export async function getMessages() {
  const response = await fetch(
    `${API_URL}/api/admin/messages`,
    {
      headers: {
        Authorization: `Bearer ${getAdminToken()}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch messages");
  }

  return data.messages;
}

// Fetch individual message
export async function getMessageById(id) {
  const response = await fetch(
    `${API_URL}/api/admin/messages/${id}`,
    {
      headers: {
        Authorization: `Bearer ${getAdminToken()}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch message");
  }

  return data.message;
}

// Delete message
export async function deleteMessage(id) {
  const response = await fetch(
    `${API_URL}/api/admin/messages/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${getAdminToken()}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete message");
  }

  return data;
}


// Update message read/unread status
export async function updateMessageStatus(id, is_read) {
  const response = await fetch(
    `${API_URL}/api/admin/messages/${id}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getAdminToken()}`,
      },
      body: JSON.stringify({ is_read }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update message status");
  }

  return data;
}

// Logout admin
export function adminLogout() {
  sessionStorage.removeItem(TOKEN_KEY);
}
