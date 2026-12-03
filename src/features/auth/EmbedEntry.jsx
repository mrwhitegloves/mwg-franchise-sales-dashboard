// Entry of the Sales App inside the admin dashboard (AO6): /embed#lead=<id>&t=<token>.
// The token came from the admin backend for this admin user (same access rules as a Sales App
// login). It is kept in this tab's sessionStorage only — a normal Sales App login is not touched.
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loggedIn, selectToken } from "@/app/authSlice";
import { isEmbedded } from "@/lib/config";

const readHash = () => {
  const p = new URLSearchParams(String(window.location.hash || "").replace(/^#/, ""));
  return { lead: p.get("lead"), token: p.get("t") };
};

export default function EmbedEntry() {
  const dispatch = useDispatch();
  const token = useSelector(selectToken);
  const [target] = useState(readHash);
  useEffect(() => {
    if (!target.token) return;
    dispatch(loggedIn({ token: target.token, user: null, embed: true }));
    window.history.replaceState(null, "", window.location.pathname);   // the token leaves the address bar
  }, [dispatch, target.token]);

  if (target.token && token !== target.token) return null;   // until the session is stored
  if (!target.token && !isEmbedded()) return <p className="p-6 text-sm text-muted-foreground">Open this lead from the admin dashboard.</p>;
  return <Navigate to={target.lead && /^[a-f0-9]{24}$/.test(target.lead) ? `/leads/${target.lead}` : "/leads"} replace />;
}
