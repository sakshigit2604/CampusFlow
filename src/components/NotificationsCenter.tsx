import React from 'react';
import { Bell, Check, Trash2, X, AlertCircle } from 'lucide-react';
import { AppNotification } from '../types';

interface NotificationsCenterProps {
  darkMode: boolean;
  notifications: AppNotification[];
  onMarkAllAsRead: () => void;
  onClearAll: () => void;
  onRemove: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationsCenter: React.FC<NotificationsCenterProps> = ({
  darkMode,
  notifications,
  onMarkAllAsRead,
  onClearAll,
  onRemove,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
      <div className="absolute inset-0 overflow-hidden">
        {/* Backdrop background overlay */}
        <div
          onClick={onClose}
          className="absolute inset-0 bg-neutral-950/60 backdrop-blur-sm transition-opacity"
          aria-hidden="true"
        />

        <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
          <div
            className={`pointer-events-auto w-screen max-w-md transform transition-all duration-300 ease-in-out ${
              darkMode ? 'bg-neutral-900 text-white' : 'bg-white text-neutral-800'
            }`}
          >
            <div className="flex h-full flex-col overflow-y-scroll shadow-2xl">
              {/* Header */}
              <div className="px-4 py-5 sm:px-6 border-b border-neutral-700/30">
                <div className="flex items-start justify-between">
                  <h2 className="text-lg font-bold flex items-center gap-2">
                    <Bell className="h-5 w-5 text-teal-400" />
                    Campus Alerts
                    {unreadCount > 0 && (
                      <span className="ml-1 px-2.5 py-0.5 rounded-full bg-teal-400 text-neutral-950 font-extrabold text-xs">
                        {unreadCount} New
                      </span>
                    )}
                  </h2>
                  <div className="ml-3 flex h-7 items-center">
                    <button
                      id="close-notif-btn"
                      type="button"
                      onClick={onClose}
                      className="rounded-md text-neutral-400 hover:text-teal-400 focus:outline-none"
                    >
                      <span className="sr-only">Close panel</span>
                      <X className="h-6 w-6" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    id="mark-read-btn"
                    onClick={onMarkAllAsRead}
                    disabled={unreadCount === 0}
                    className="text-xs px-3 py-1.5 rounded-lg border border-teal-500/20 text-teal-400 bg-teal-500/5 hover:bg-teal-500/10 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 font-medium transition-all"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Mark all read
                  </button>
                  <button
                    id="clear-all-notif-btn"
                    onClick={onClearAll}
                    disabled={notifications.length === 0}
                    className="text-xs px-3 py-1.5 rounded-lg border border-red-500/20 text-red-400 bg-red-500/5 hover:bg-red-500/10 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 font-medium transition-all"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Clear all
                  </button>
                </div>
              </div>

              {/* Main Notification List */}
              <div className="relative flex-1 py-4 px-4">
                {notifications.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-[50vh] text-center px-4">
                    <div className="p-4 bg-teal-400/5 rounded-full text-neutral-500 mb-3">
                      <Bell className="h-8 w-8 text-neutral-500" />
                    </div>
                    <p className="font-bold text-neutral-400 text-sm">All caught up!</p>
                    <p className="text-xs text-neutral-500 mt-1 max-w-[240px]">
                      You do not have any pending notifications right now.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {notifications.map((notif) => {
                      let typeLabel = '';
                      let typeColor = '';
                      switch (notif.type) {
                        case 'carpool':
                          typeLabel = 'Carpool';
                          typeColor = 'border-teal-400/30 bg-teal-500/5 text-teal-400';
                          break;
                        case 'cycle':
                          typeLabel = 'Cycle Rental';
                          typeColor = 'border-amber-400/30 bg-amber-500/5 text-amber-400';
                          break;
                        case 'shuttle':
                          typeLabel = 'Shuttle';
                          typeColor = 'border-blue-400/30 bg-blue-500/5 text-blue-400';
                          break;
                        default:
                          typeLabel = 'System';
                          typeColor = 'border-neutral-700/50 bg-neutral-800/40 text-neutral-300';
                      }

                      return (
                        <div
                          id={`notification-${notif.id}`}
                          key={notif.id}
                          className={`p-3.5 rounded-xl border transition-all ${
                            notif.read
                              ? 'border-neutral-700/40 bg-neutral-800/10 opacity-75'
                              : 'border-teal-500/30 bg-teal-500/5'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border ${typeColor}`}>
                                {typeLabel}
                              </span>
                              {!notif.read && (
                                <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping" />
                              )}
                            </div>
                            <button
                              id={`remove-notif-btn-${notif.id}`}
                              onClick={() => onRemove(notif.id)}
                              className="text-neutral-500 hover:text-red-400 transition-colors p-0.5 rounded"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>

                          <h3 className={`text-sm font-bold mt-2 ${notif.read ? 'text-neutral-300' : 'text-neutral-100'}`}>
                            {notif.title}
                          </h3>
                          <p className="text-xs text-neutral-400 mt-1 leading-relaxed">{notif.message}</p>

                          <div className="mt-2.5 flex items-center justify-between text-[10px] text-neutral-500 font-mono">
                            <span>{new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            <span>{new Date(notif.timestamp).toLocaleDateString()}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
