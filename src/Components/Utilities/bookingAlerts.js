// src/Components/Utilities/bookingAlerts.js
// Facebook-style red count on "My Bookings": how many of your bookings changed since you last looked
// (approved / confirmed / cancelled by the desk). Opening My Bookings (or its billing page) clears it.
//
// "Seen" is remembered per account in localStorage as { bookingId: statusYouLastSaw }.
// The first time an account is seen on a device everything counts as already seen, so old bookings never flash a badge.
// A "pending" booking and one you cancelled yourself are never news.
import { useCallback, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { API_BASE_URL } from "../../config";
import { authFetch } from "./authFetch";

const POLL_MS = 90 * 1000; // only while the tab is open and visible
const keyFor = (uid) => `bookingSeen:${uid}`;

const readSeen = (uid) => {
  try {
    const v = JSON.parse(localStorage.getItem(keyFor(uid)));
    return v && typeof v === "object" ? v : null;
  } catch {
    return null;
  }
};
const writeSeen = (uid, seen) => {
  try {
    localStorage.setItem(keyFor(uid), JSON.stringify(seen));
  } catch {
    /* storage can be blocked: the badge simply will not persist */
  }
};

const isNews = (b) => b.status !== "pending" && !(b.status === "cancelled" && b.cancelReason === "customer");

/* pure helper, easy to test: returns { seen, count } */
export const settleAlerts = (bookings, stored, { viewing = false } = {}) => {
  const first = stored === null;
  const seen = {};
  bookings.forEach((b) => {
    const was = stored?.[b._id];
    // looking at the bookings page, first visit on this device, or nothing to announce: it counts as seen
    seen[b._id] = viewing || first || !isNews(b) ? b.status : was;
  });
  const count = viewing || first ? 0 : bookings.filter((b) => isNews(b) && seen[b._id] !== b.status).length;
  return { seen, count };
};

export function useBookingAlerts(user, pathname) {
  const [count, setCount] = useState(0);
  const prev = useRef(null);
  const viewing = useRef(false);
  viewing.current = pathname === "/my-bookings" || pathname.startsWith("/my-bookings/");
  const uid = user?.uid;

  // force = true right after leaving the bookings pages: whatever you did or saw there is already seen
  const refresh = useCallback(async (force = false) => {
    if (!uid) return;
    try {
      const res = await authFetch(`${API_BASE_URL}/api/bookings/user/${uid}`);
      if (!res.ok) return;
      const list = await res.json();
      if (!Array.isArray(list)) return;
      const { seen, count: n } = settleAlerts(list, readSeen(uid), { viewing: force || viewing.current });
      writeSeen(uid, seen);
      if (prev.current !== null && n > prev.current) {
        toast("Your booking has an update. Open My Bookings to see it.", { icon: "🔔" });
      }
      prev.current = n;
      setCount(n);
    } catch {
      /* offline or server asleep: try again next round */
    }
  }, [uid]);

  // reset when the account changes, then check now and whenever the page changes
  useEffect(() => {
    prev.current = null;
    setCount(0);
  }, [uid]);
  const wasViewing = useRef(false);
  useEffect(() => {
    const leaving = wasViewing.current && !viewing.current;
    wasViewing.current = viewing.current;
    refresh(leaving);
  }, [refresh, pathname]);

  // keep checking while the tab is visible
  useEffect(() => {
    if (!uid) return undefined;
    const tick = () => document.visibilityState === "visible" && refresh();
    const id = setInterval(tick, POLL_MS);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [uid, refresh]);

  return count;
}
