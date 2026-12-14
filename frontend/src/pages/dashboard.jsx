import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  FolderKanban,
  Compass,
  UserCircle,
  Users,
  Plus,
  ArrowUpRight,
  GraduationCap,
  Code,
  LogOut,
  Check,
} from "lucide-react";

function Dashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notificationLoading, setNotificationLoading] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const response = await fetch("http://localhost:5000/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await response.json();

        if (!response.ok) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
          return;
        }

        setUser(data.user);
      } catch (error) {
        console.error("Error fetching user:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate, token]);

  const fetchNotifications = async () => {
    if (!token) return;

    setNotificationLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/notifications", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setNotifications(data.notifications);
        setUnreadCount(data.unreadCount);
      }
    } catch (error) {
      console.error("Error fetching notifications:", error);
    } finally {
      setNotificationLoading(false);
    }
  };

  useEffect(() => {
    if (!token) return;

    fetchNotifications();

    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, [token]);

  const markAsRead = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/notifications/${id}/read`,
        {
          method: "PUT",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (response.ok) {
        setNotifications((previous) =>
          previous.map((item) =>
            item._id === id ? { ...item, isRead: true } : item
          )
        );
        setUnreadCount((previous) => Math.max(0, previous - 1));
      }
    } catch (error) {
      console.error("Error marking notification as read:", error);
    }
  };

  const markAllAsRead = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/notifications/read-all",
        {
          method: "PUT",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (response.ok) {
        setNotifications((previous) =>
          previous.map((item) => ({ ...item, isRead: true }))
        );
        setUnreadCount(0);
      }
    } catch (error) {
      console.error("Error marking all notifications as read:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case "join_request":
        return "👋";
      case "request_accepted":
        return "🎉";
      case "request_rejected":
        return "📩";
      default:
        return "🔔";
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080816] text-gray-300">
        Loading your workspace...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080816] text-white">
        Unable to load your profile. Please log in again.
      </div>
    );
  }

  const navigationCards = [
    {
      title: "My Projects",
      description: "Manage the projects you've created and joined.",
      icon: FolderKanban,
      path: "/my-projects",
    },
    {
      title: "My Profile",
      description: "Update your skills, interests and introduction.",
      icon: UserCircle,
      path: "/profile",
    },
    {
      title: "Student Directory",
      description: "Discover students with skills that complement yours.",
      icon: Users,
      path: "/students",
    },
    {
      title: "Explore Projects",
      description: "Find interesting projects and collaboration opportunities.",
      icon: Compass,
      path: "/explore-projects",
    },
  ];

  return (
    <div className="min-h-screen bg-[#080816] text-white">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#0d0d20]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <h1 className="text-2xl font-bold tracking-tight">
            Team<span className="text-violet-400">Forge</span>
          </h1>

          <div className="flex items-center gap-3">

            {/* NOTIFICATIONS */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  if (!showNotifications) fetchNotifications();
                }}
                className="relative rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-gray-300 transition hover:bg-white/10"
                aria-label="Notifications"
              >
                <Bell size={19} />

                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-500 px-1 text-[10px] font-bold">
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowNotifications(false)}
                  />

                  <div className="absolute right-0 top-14 z-50 w-[320px] overflow-hidden rounded-2xl border border-white/10 bg-[#15152b] shadow-2xl sm:w-96">

                    <div className="flex items-center justify-between border-b border-white/10 p-4">
                      <div>
                        <h3 className="font-semibold">Notifications</h3>
                        <p className="mt-1 text-xs text-gray-400">
                          {unreadCount} unread
                        </p>
                      </div>

                      <button
                        onClick={fetchNotifications}
                        className="text-xs text-violet-400 hover:text-violet-300"
                      >
                        Refresh
                      </button>
                    </div>

                    {unreadCount > 0 && (
                      <button
                        onClick={markAllAsRead}
                        className="flex w-full items-center gap-2 border-b border-white/10 px-4 py-3 text-left text-xs text-violet-300 hover:bg-white/5"
                      >
                        <Check size={14} />
                        Mark all as read
                      </button>
                    )}

                    <div className="max-h-96 overflow-y-auto">
                      {notificationLoading && notifications.length === 0 ? (
                        <p className="p-6 text-center text-sm text-gray-400">
                          Loading notifications...
                        </p>
                      ) : notifications.length === 0 ? (
                        <div className="p-8 text-center">
                          <Bell size={25} className="mx-auto text-gray-500" />
                          <p className="mt-3 text-sm text-gray-400">
                            No notifications yet.
                          </p>
                        </div>
                      ) : (
                        notifications.map((notification) => (
                          <div
                            key={notification._id}
                            className={`border-b border-white/[0.06] p-4 ${
                              !notification.isRead ? "bg-violet-500/[0.06]" : ""
                            }`}
                          >
                            <div className="flex gap-3">
                              <span className="text-xl">
                                {getNotificationIcon(notification.type)}
                              </span>

                              <div className="min-w-0 flex-1">
                                <p className="text-sm leading-6 text-gray-200">
                                  {notification.message}
                                </p>

                                {notification.project?.title && (
                                  <p className="mt-1 text-xs text-violet-400">
                                    {notification.project.title}
                                  </p>
                                )}

                                <p className="mt-2 text-xs text-gray-500">
                                  {new Date(notification.createdAt).toLocaleString()}
                                </p>

                                {!notification.isRead && (
                                  <button
                                    onClick={() => markAsRead(notification._id)}
                                    className="mt-2 text-xs text-violet-400 hover:text-violet-300"
                                  >
                                    Mark as read
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-gray-300 transition hover:border-red-400/30 hover:bg-red-500/10 hover:text-red-300"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-7xl px-6 py-12">

        {/* WELCOME */}
        <section className="relative mb-12 overflow-hidden rounded-3xl border border-violet-400/10 bg-gradient-to-br from-[#17132e] via-[#111329] to-[#10172b] p-8 sm:p-12">

          <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-violet-600/10 blur-3xl" />

          <div className="relative z-10 max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-violet-400">
              Your workspace
            </p>

            <h2 className="text-3xl font-bold leading-tight sm:text-5xl">
              Welcome back, {user.name}!
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-gray-400">
              Your next great collaboration starts here. Discover projects,
              connect with talented students and turn ideas into reality.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => navigate("/create-project")}
                className="flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-semibold transition hover:bg-violet-500"
              >
                <Plus size={18} />
                Create Project
              </button>

              <button
                onClick={() => navigate("/explore-projects")}
                className="rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 font-medium text-gray-200 transition hover:bg-white/10"
              >
                Explore Projects
              </button>
            </div>
          </div>
        </section>

        {/* WORKSPACE NAVIGATION */}
        <section>
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
              Workspace
            </p>
            <h3 className="mt-2 text-2xl font-bold">
              Your shortcuts
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Everything you need, organized in one place.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {navigationCards.map((card) => {
              const Icon = card.icon;

              return (
                <button
                  key={card.title}
                  onClick={() => navigate(card.path)}
                  className="group rounded-2xl border border-white/[0.08] bg-[#111126] p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-[#17172f]"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div className="rounded-xl border border-violet-400/10 bg-violet-500/10 p-3 text-violet-300">
                      <Icon size={22} />
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="text-gray-600 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-300"
                    />
                  </div>

                  <h4 className="text-lg font-semibold text-gray-100">
                    {card.title}
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {card.description}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* ACCOUNT OVERVIEW */}
        <section className="mt-12 rounded-2xl border border-white/[0.08] bg-[#111126] p-7 sm:p-8">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
              Account overview
            </p>
            <h3 className="mt-2 text-xl font-bold">Your information</h3>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <UserCircle className="mt-1 text-violet-400" size={20} />
              <div>
                <p className="text-xs text-gray-500">Full name</p>
                <p className="mt-1 font-medium">{user.name}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <GraduationCap className="mt-1 text-violet-400" size={20} />
              <div>
                <p className="text-xs text-gray-500">College</p>
                <p className="mt-1 font-medium">{user.college}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <UserCircle className="mt-1 text-violet-400" size={20} />
              <div>
                <p className="text-xs text-gray-500">Email address</p>
                <p className="mt-1 break-all font-medium">{user.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Code className="mt-1 text-violet-400" size={20} />
              <div>
                <p className="text-xs text-gray-500">Skills</p>
                <p className="mt-1 font-medium">
                  {user.skills?.join(", ") || "Not added yet"}
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate("/profile")}
            className="mt-7 border-b border-violet-400/40 pb-1 text-sm font-medium text-violet-300 transition hover:text-violet-200"
          >
            Edit profile →
          </button>
        </section>

        <footer className="mt-12 border-t border-white/[0.06] py-6 text-center text-xs text-gray-600">
          TeamForge · Build together. Create together.
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;