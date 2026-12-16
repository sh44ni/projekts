"use client";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Icon from "./Icon";
import { MODULES, canAccess } from "../../../lib/crm/definitions";
import { WorkspaceContext, requestData, Modal, ErrorBox } from "./shared";

export function Brand() {
  return (
    <span className="cw-brand">
      <svg viewBox="0 0 100 120" aria-hidden="true">
        <polygon
          points="46,12 92,38.5 92,90 50,114.5 50,92.5 74,78.5 74,49.5 27,22.5"
          fill="#F4F4F8"
        />
        <polygon
          points="8,64 28.5,52 47,62.5 26.5,74.5 26.5,118 8,107.5"
          fill="#A9A9BC"
        />
      </svg>
      <span>
        projekts <small>Workspace</small>
      </span>
    </span>
  );
}
export function CrmLogin() {
  const [mode, setMode] = useState("named"),
    [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  return (
    <div data-crm-root className="cw-login">
      <section>
        <Brand />
        <h1>Sign in</h1>
        <p>Your clients, pipeline and documents in one workspace.</p>
        <div className="cw-tabs">
          <button
            type="button"
            aria-pressed={mode === "named"}
            onClick={() => setMode("named")}
          >
            Named account
          </button>
          <button
            type="button"
            aria-pressed={mode === "setup"}
            onClick={() => setMode("setup")}
          >
            First-time setup
          </button>
        </div>
        <form
          className="cw-form"
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            setError("");
            try {
              const response = await fetch("/api/crm/auth", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  email: mode === "named" ? email : "",
                  password,
                }),
              });
              const data = await response.json();
              if (!response.ok) throw Error(data.error || "Sign-in failed.");
              location.assign(
                data.actor?.role === "finance" ? "/crm/invoices" : "/crm/overview",
              );
            } catch (err) {
              setError(err.message);
              setBusy(false);
            }
          }}
        >
          {mode === "named" ? (
            <label className="cw-field">
              <span>Email</span>
              <input
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          ) : (
            <p className="cw-muted">
              Use the existing workspace password to set up its first named
              owner.
            </p>
          )}
          <label className="cw-field">
            <span>Password</span>
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <ErrorBox error={error} />
          <button className="cw-primary" disabled={busy}>
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>
          <a className="cw-muted" href="https://projektsvision.com/">
          Return to website
        </a>
      </section>
    </div>
  );
}
function SearchDialog({ onClose }) {
  const [query, setQuery] = useState(""),
    [results, setResults] = useState([]),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    if (query.trim().length < 2) {
      setResults([]);
      return () => controller.abort();
    }
    setBusy(true);
    const timer = setTimeout(
      () =>
        requestData("search", { q: query }, controller.signal)
          .then(setResults)
          .catch((e) => {
            if (e.name !== "AbortError") setError(e.message);
          })
          .finally(() => setBusy(false)),
      220,
    );
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);
  return (
    <Modal title="Search workspace" onClose={onClose}>
      <div className="cw-form">
        <label className="cw-field">
          <span>Search clients, leads and documents</span>
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setError("");
            }}
          />
        </label>
        <ErrorBox error={error} />
        {busy && <p role="status">Searching…</p>}
        <ul className="cw-search-results">
          {results.map((result) => (
            <li key={`${result.type}-${result.id}`}>
              <Link href={result.href} onClick={onClose}>
                <strong>{result.label}</strong>
                <small>{result.type}</small>
              </Link>
            </li>
          ))}
        </ul>
        {query.length > 1 && !busy && !results.length && (
          <p className="cw-muted">No matching records.</p>
        )}
      </div>
    </Modal>
  );
}
export default function CrmShell({ actor, children }) {
  const path = usePathname(),
    router = useRouter();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [meta, setMeta] = useState(null),
    [refreshKey, setRefreshKey] = useState(0),
    [error, setError] = useState("");
  const [dirtySources, setDirtySources] = useState({}),
    [searchOpen, setSearchOpen] = useState(false),
    [navOpen, setNavOpen] = useState(false),
    [accountOpen, setAccountOpen] = useState(false),
    [leaving, setLeaving] = useState(null);
  const dirty = Object.values(dirtySources).some(Boolean);
  const dirtyRef = useRef(dirty),
    locationRef = useRef(null);
  dirtyRef.current = dirty;
  useLayoutEffect(() => {
    locationRef.current = {
      href: location.pathname + location.search + location.hash,
      state: history.state,
    };
  });
  const setDirtySource = useCallback(
    (key, value) =>
      setDirtySources((old) => {
        if (Boolean(old[key]) === value) return old;
        const next = { ...old };
        if (value) next[key] = true;
        else delete next[key];
        return next;
      }),
    [],
  );
  const refresh = () => setRefreshKey((x) => x + 1);
  const active = MODULES.find((x) => path === `/crm/${x.id}`);
  const accessibleModules = MODULES.filter((module) => canAccess(actor.role, module.id));
  const logout = async () => {
    try {
      const response = await fetch("/api/crm/auth", { method: "DELETE" });
      if (!response.ok) throw Error("Could not sign out. Try again.");
      location.assign("/crm");
    } catch (e) {
      setError(e.message);
    }
  };
  const requestLeave = (action) => {
    if (dirty) setLeaving(action);
    else if (action.type === "logout") logout();
    else router.push(action.href);
  };
  useEffect(() => {
    const controller = new AbortController();
    requestData("meta", {}, controller.signal)
      .then(setMeta)
      .catch((e) => {
        if (e.name !== "AbortError") setError(e.message);
      });
    return () => controller.abort();
  }, [refreshKey]);
  useEffect(() => {
    const key = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (!document.querySelector("dialog[open],[data-workspace-canvas]"))
          setSearchOpen(true);
      }
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);
  useEffect(() => {
    if (!dirty) return;
    const before = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", before);
    return () => window.removeEventListener("beforeunload", before);
  }, [dirty]);
  useEffect(() => {
    const back = (e) => {
      if (!dirtyRef.current || !locationRef.current) return;
      const previous = locationRef.current,
        href = location.pathname + location.search + location.hash;
      if (href === previous.href) return;
      e.stopImmediatePropagation();
      history.pushState(previous.state, "", previous.href);
      setLeaving({ href });
    };
    window.addEventListener("popstate", back, true);
    return () => window.removeEventListener("popstate", back, true);
  }, []);
  return (
    <WorkspaceContext.Provider
      value={{
        actor,
        meta,
        refreshKey,
        refresh,
        dirty,
        setDirtySource,
        requestLeave,
      }}
    >
      <div
        data-crm-root
        data-cw-section={active?.id}
        className="cw-root"
        onClickCapture={(e) => {
          const link = e.target.closest("a[href]");
          if (dirty && link && !link.target && link.href !== location.href) {
            e.preventDefault();
            e.stopPropagation();
            requestLeave({ href: link.getAttribute("href") });
          }
        }}
      >
        <div className="cw-workspace">
          <header className="cw-topbar">
            <Brand />
            <button
              className="cw-module-trigger"
              disabled={!ready}
              aria-label="Open workspace navigation"
              aria-haspopup="dialog"
              aria-expanded={navOpen}
              onClick={() => setNavOpen(true)}
            >
              <Icon name={active?.id || "menu"} />
              <span>{active?.label || "Document"}</span>
              <Icon name="chevron" />
            </button>
            <div className="cw-top-actions">
              <button
                className="cw-search-trigger"
                disabled={!ready}
                onClick={() => setSearchOpen(true)}
              >
                <Icon name="search" />
                <span>Search workspace</span>
                <kbd>Ctrl K</kbd>
              </button>
              <button
                type="button"
                className="cw-icon cw-refresh"
                aria-label="Refresh workspace"
                onClick={refresh}
              >
                <Icon name="refresh" />
              </button>
              <button
                type="button"
                className="cw-profile-trigger"
                disabled={!ready}
                aria-label="Open account menu"
                aria-haspopup="dialog"
                onClick={() => setAccountOpen(true)}
              >
                <span className="cw-avatar">
                  {actor.name
                    ?.split(" ")
                    .map((x) => x[0])
                    .slice(0, 2)
                    .join("") || "PV"}
                </span>
                <span className="cw-profile-name">{actor.name}</span>
                <Icon name="chevron" />
              </button>
            </div>
          </header>
          {actor.legacy && (
            <div className="cw-setup-banner">
              {meta?.setupRequired
                ? "Set up a named owner to enable workspace changes."
                : "Sign in with your named account to make changes."}{" "}
              <Link href="/crm/settings">
                Owner setup <Icon name="arrow" />
              </Link>
            </div>
          )}
          <div className="cw-workspace-body">
            <nav className="cw-dock" aria-label="CRM modules">
              {accessibleModules.map((module) => (
                <Link
                  key={module.id}
                  prefetch={false}
                  href={`/crm/${module.id}`}
                  aria-current={active?.id === module.id ? "page" : undefined}
                >
                  <span className="cw-dock-icon"><Icon name={module.id} /></span>
                  {module.label}
                </Link>
              ))}
            </nav>
            <main className="cw-main">
              <ErrorBox error={error} />
              {children}
            </main>
          </div>
        </div>
        {navOpen && (
          <Modal
            title="Workspace navigation"
            onClose={() => setNavOpen(false)}
            className="cw-modules-dialog"
          >
            <p className="cw-dialog-intro">Where would you like to go?</p>
            <nav className="cw-module-grid" aria-label="Workspace modules">
              {accessibleModules.map(
                (module) => (
                  <Link
                    key={module.id}
                    prefetch={false}
                    href={`/crm/${module.id}`}
                    aria-current={
                      path === `/crm/${module.id}` ? "page" : undefined
                    }
                    onClick={() => setNavOpen(false)}
                  >
                    <Icon name={module.id} />
                    <span>{module.label}</span>
                    {module.badge && (
                      <small className="cw-dip">{module.badge}</small>
                    )}
                  </Link>
                ),
              )}
            </nav>
          </Modal>
        )}
        {accountOpen && (
          <Modal title="Your workspace" onClose={() => setAccountOpen(false)}>
            <div className="cw-dialog-body">
              <div className="cw-account-identity">
                <span className="cw-avatar">{actor.name?.[0] || "P"}</span>
                <div>
                  <strong>{actor.name}</strong>
                  <p className="cw-muted">
                    {actor.legacy ? "Owner setup required" : actor.role}
                  </p>
                </div>
              </div>
              <div className="cw-account-links">
                {canAccess(actor.role, "settings") && (
                  <Link
                    href="/crm/settings"
                    onClick={() => setAccountOpen(false)}
                  >
                    <Icon name="settings" />
                    Workspace settings
                    <Icon name="arrow" />
                  </Link>
                )}
                <a href="/" target="_blank" rel="noopener noreferrer">
                  <Icon name="external" />
                  Open website
                  <Icon name="arrow" />
                </a>
                <button onClick={() => requestLeave({ type: "logout" })}>
                  <Icon name="logout" />
                  Sign out
                </button>
              </div>
            </div>
          </Modal>
        )}
        {searchOpen && <SearchDialog onClose={() => setSearchOpen(false)} />}
        {leaving && (
          <Modal
            title="Leave unsaved changes?"
            onClose={() => setLeaving(null)}
          >
            <div className="cw-dialog-body">
              <p>
                Your draft has not been saved. Keep editing or discard it to
                continue.
              </p>
              <div className="cw-form-actions">
                <button onClick={() => setLeaving(null)}>Keep editing</button>
                <button
                  className="cw-danger"
                  onClick={() => {
                    const action = leaving;
                    setLeaving(null);
                    setNavOpen(false);
                    setAccountOpen(false);
                    setSearchOpen(false);
                    setDirtySources({});
                    if (action.type === "logout") logout();
                    else router.push(action.href);
                  }}
                >
                  Discard changes
                </button>
              </div>
            </div>
          </Modal>
        )}
      </div>
    </WorkspaceContext.Provider>
  );
}
