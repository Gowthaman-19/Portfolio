
import { useEffect, useState } from "react";

import {
  getMessages,
  getMessageById,
  deleteMessage,
  updateMessageStatus,
  adminLogout,
} from "../services/adminApi";

import "./AdminDashboard.css";

function AdminDashboard({ admin, onLogout }) {
  const [messages, setMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  // LOAD MESSAGES
  const loadMessages = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getMessages();
      setMessages(data);

      setSelectedMessage((previous) => {
        if (!previous) return null;

        return data.find(
          (message) => message.id === previous.id
        ) || null;
      });
    } catch (err) {
      setError(err.message || "Unable to load messages.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  // MESSAGE COUNTS
  const unreadCount = messages.filter(
    (message) => !Boolean(message.is_read)
  ).length;

  const readCount = messages.length - unreadCount;

  // FILTER AND SEARCH
  const filteredMessages = messages
    .filter((message) => {
      if (filter === "read") return Boolean(message.is_read);
      if (filter === "unread") return !Boolean(message.is_read);
      return true;
    })
    .filter((message) => {
      const query = search.toLowerCase().trim();

      if (!query) return true;

      return (
        message.name?.toLowerCase().includes(query) ||
        message.email?.toLowerCase().includes(query) ||
        message.subject?.toLowerCase().includes(query) ||
        message.message?.toLowerCase().includes(query)
      );
    });

  // OPEN MESSAGE
  const openMessage = async (id) => {
    try {
      setError("");

      const data = await getMessageById(id);
      setSelectedMessage(data);
    } catch (err) {
      setError(err.message || "Unable to open message.");
    }
  };

  // UPDATE READ / UNREAD
  const handleStatusUpdate = async (id, is_read) => {
    try {
      setUpdatingStatus(true);
      setError("");

      await updateMessageStatus(id, is_read);

      setMessages((previous) =>
        previous.map((message) =>
          message.id === id
            ? { ...message, is_read }
            : message
        )
      );

      setSelectedMessage((previous) =>
        previous && previous.id === id
          ? { ...previous, is_read }
          : previous
      );
    } catch (err) {
      setError(err.message || "Unable to update message status.");
    } finally {
      setUpdatingStatus(false);
    }
  };

  // DELETE MESSAGE
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this message?"
    );

    if (!confirmed) return;

    try {
      setDeleting(true);
      setError("");

      await deleteMessage(id);

      setMessages((previous) =>
        previous.filter((message) => message.id !== id)
      );

      setSelectedMessage(null);
    } catch (err) {
      setError(err.message || "Unable to delete message.");
    } finally {
      setDeleting(false);
    }
  };

  // LOGOUT
  const handleLogout = () => {
    adminLogout();
    onLogout();
  };

  // DATE FORMAT
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="admin-dashboard">

      {/* SIDEBAR */}
      <aside className="admin-sidebar">

        <div className="admin-brand">
          <span className="brand-icon">G.</span>
          <span>GOWTHAMAN<span>.</span></span>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="sidebar-nav">

          <button className="sidebar-link active">
            <span>▦</span> Dashboard
          </button>

          <button
            className="sidebar-link"
            onClick={() => {
              setFilter("all");
              document.getElementById("message-inbox")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
          >
            <span>✉</span> Messages
            <span className="sidebar-count">{messages.length}</span>
          </button>

          <button
            className="sidebar-link"
            onClick={() => {
              setFilter("unread");
              document.getElementById("message-inbox")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
          >
            <span>●</span> Unread
            <span className="sidebar-count">{unreadCount}</span>
          </button>

        </nav>

        <div className="sidebar-bottom">

          <div className="admin-profile">
            <div className="profile-avatar">
              {(admin?.name || "A").charAt(0).toUpperCase()}
            </div>

            <div className="profile-info">
              <strong>{admin?.name || "Admin"}</strong>
              <span>Administrator</span>
            </div>
          </div>

          <button className="logout-button" onClick={handleLogout}>
            ↪ Sign out
          </button>

        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="admin-main">

        {/* HEADER */}
        <header className="admin-header">

          <div>
            <span className="dashboard-overline">OVERVIEW</span>
            <h1>Dashboard<span>.</span></h1>
            <p>Welcome back, {admin?.name || "Admin"}.</p>
          </div>

          <button
            className="refresh-button"
            onClick={loadMessages}
            disabled={loading}
          >
            ↻ Refresh
          </button>

        </header>

        {/* ERROR */}
        {error && (
          <div className="dashboard-error" role="alert">
            {error}
          </div>
        )}

        {/* STATISTICS */}
        <section className="dashboard-stats">

          <div className="stat-card">
            <div className="stat-top">
              <span>Total Messages</span>
              <span className="stat-icon">✉</span>
            </div>
            <h2>{messages.length}</h2>
            <p>All contact submissions</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Unread Messages</span>
              <span className="stat-icon">●</span>
            </div>
            <h2>{unreadCount}</h2>
            <p>Messages waiting for review</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Read Messages</span>
              <span className="stat-icon">✓</span>
            </div>
            <h2>{readCount}</h2>
            <p>Messages already reviewed</p>
          </div>

        </section>

        {/* CONTACT INBOX */}
        <section className="message-section" id="message-inbox">

          <div className="section-heading">

            <div>
              <span className="dashboard-overline">COMMUNICATION</span>
              <h2>Contact Inbox</h2>
              <p>Messages received through your portfolio.</p>
            </div>

            <span className="message-total">
              {messages.length} Messages
            </span>

          </div>

          {/* SEARCH */}
          <div className="message-search">
            <span>⌕</span>

            <input
              type="search"
              placeholder="Search name, email, subject or message..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          {/* FILTERS */}
          <div className="message-filters">

            <button
              className={filter === "all" ? "filter-button active" : "filter-button"}
              onClick={() => setFilter("all")}
            >
              All ({messages.length})
            </button>

            <button
              className={filter === "unread" ? "filter-button active" : "filter-button"}
              onClick={() => setFilter("unread")}
            >
              Unread ({unreadCount})
            </button>

            <button
              className={filter === "read" ? "filter-button active" : "filter-button"}
              onClick={() => setFilter("read")}
            >
              Read ({readCount})
            </button>

          </div>

          {/* INBOX LAYOUT */}
          <div className="inbox-layout">

            {/* MESSAGE LIST */}
            <div className="message-list">

              {loading ? (
                <div className="empty-state">
                  Loading messages...
                </div>
              ) : filteredMessages.length === 0 ? (
                <div className="empty-state">
                  <span>✉</span>
                  <h3>No messages found</h3>
                  <p>Try another search or filter.</p>
                </div>
              ) : (
                filteredMessages.map((message) => (

                  <button
                    key={message.id}
                    className={`message-item ${
                      selectedMessage?.id === message.id ? "selected" : ""
                    } ${!Boolean(message.is_read) ? "unread-message" : ""}`}
                    onClick={() => openMessage(message.id)}
                  >

                    <div className="message-avatar">
                      {message.name.charAt(0).toUpperCase()}
                    </div>

                    <div className="message-preview">

                      <div className="message-preview-top">
                        <strong>{message.name}</strong>
                        <span>{formatDate(message.created_at)}</span>
                      </div>

                      <h4>{message.subject}</h4>
                      <p>{message.message}</p>

                      <span
                        className={`message-status ${
                          Boolean(message.is_read) ? "read" : "unread"
                        }`}
                      >
                        {Boolean(message.is_read) ? "Read" : "Unread"}
                      </span>

                    </div>

                  </button>

                ))
              )}

            </div>

            {/* MESSAGE DETAILS */}
            <div className="message-details">

              {selectedMessage ? (

                <>

                  <div className="details-header">

                    <div>
                      <span className="dashboard-overline">
                        MESSAGE DETAILS
                      </span>
                      <h3>{selectedMessage.subject}</h3>
                    </div>

                    <button
                      className="delete-button"
                      onClick={() => handleDelete(selectedMessage.id)}
                      disabled={deleting}
                    >
                      {deleting ? "Deleting..." : "Delete"}
                    </button>

                  </div>

                  {/* SENDER */}
                  <div className="sender-details">

                    <div className="message-avatar large">
                      {selectedMessage.name.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <strong>{selectedMessage.name}</strong>
                      <a href={`mailto:${selectedMessage.email}`}>
                        {selectedMessage.email}
                      </a>
                    </div>

                  </div>

                  <div className="details-date">
                    Received on {formatDate(selectedMessage.created_at)}
                  </div>

                  {/* STATUS */}
                  <div className="details-status">

                    <span>
                      Current status:
                      <strong>
                        {Boolean(selectedMessage.is_read) ? " Read" : " Unread"}
                      </strong>
                    </span>

                    <button
                      className="status-toggle-button"
                      onClick={() =>
                        handleStatusUpdate(
                          selectedMessage.id,
                          !Boolean(selectedMessage.is_read)
                        )
                      }
                      disabled={updatingStatus}
                    >
                      {updatingStatus
                        ? "Updating..."
                        : Boolean(selectedMessage.is_read)
                        ? "Mark as Unread"
                        : "Mark as Read"}
                    </button>

                  </div>

                  {/* MESSAGE BODY */}
                  <div className="message-body">
                    {selectedMessage.message}
                  </div>

                  {/* EMAIL REPLY */}
                  <a
                    className="reply-button"
                    href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(
                      "Re: " + selectedMessage.subject
                    )}`}
                  >
                    Reply via Email →
                  </a>

                </>

              ) : (

                <div className="details-placeholder">
                  <span>✉</span>
                  <h3>Select a message</h3>
                  <p>Choose a message from your inbox to read it.</p>
                </div>

              )}

            </div>

          </div>
        </section>

        {/* FOOTER */}
        <footer className="dashboard-footer">
          GOWTHAMAN PORTFOLIO ADMIN PANEL · SECURE WORKSPACE
        </footer>

      </main>
    </div>
  );
}

export default AdminDashboard;
