import { NavLink } from "react-router-dom";
import { AWSIcon, AzureIcon, GCPIcon, OCIIcon } from "../utils/providerIcons";
import { Menu, ChevronLeft } from "lucide-react";

const providers = [
  { id: "aws", name: "AWS", color: "bg-amber-500", Icon: AWSIcon },
  { id: "azure", name: "Azure", color: "bg-sky-600", Icon: AzureIcon },
  { id: "gcp", name: "Google Cloud", color: "bg-yellow-400", Icon: GCPIcon },
  { id: "oci", name: "Oracle Cloud", color: "bg-red-500", Icon: OCIIcon },
];

function Sidebar({ collapsed, onToggle }) {
  return (
<div className="h-full">     
<div
  className={`flex h-full flex-col transition-all duration-300 ${
    collapsed ? "items-center px-2 py-4" : "px-4 py-4"
  }`}
>        {/* Fixed header — logo + collapse toggle, never scrolls */}
<div
  className={`mb-6 flex w-full shrink-0 items-center transition-all duration-300 ${
    collapsed ? "justify-center" : "justify-between"
  }`}
>         <div
  className={`relative flex-shrink-0 ${
    collapsed ? "" : ""
  }`}
>
  {/* Glow */}
  <div
    className="
      absolute
      inset-0
      rounded-3xl
      blur-2xl
      opacity-70
    "
    style={{
      background: "var(--accent-30)",
    }}
  />

  {/* Logo */}
  <div
    className={`
      relative
      flex
      items-center
      justify-center
      rounded-2xl
      overflow-hidden
      transition-all
      duration-300
      ${
        collapsed
          ? "h-14 w-14"
          : "h-16 w-16"
      }
    `}
    style={{
      background:
        "linear-gradient(135deg,var(--accent-500),var(--accent-300))",
      boxShadow: "0 15px 40px var(--accent-20)",
    }}
  >
    <span
      className={`
        font-black
        text-white
        ${
          collapsed
            ? "text-2xl"
            : "text-3xl"
        }
      `}
    >
      R
    </span>
  </div>

            <div
              className={`relative flex-shrink-0 transition-all duration-300 ${
                collapsed ? "mx-auto" : ""
              }`}
            >
              <div className="absolute inset-0 rounded-2xl bg-[var(--accent-30)] blur-xl" />
            
            </div>

            {!collapsed && (
              <div>
                <h2 className="text-lg font-bold tracking-tight text-[var(--text)]">
                  Rapyder
                </h2>
                <p className="mt-1 text-xs uppercase tracking-[0.28em] text-[var(--text-muted)]">
                  Cloud Hub
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Scrollable region — this is the part that was clipped before */}
        {!collapsed && (
          <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto pr-1">
            <div className="mb-3 px-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[var(--text-muted)]">
                Cloud Providers
              </p>
            </div>

            <nav className="space-y-2">
              {providers.map((p) => (
                <NavLink
                  key={p.id}
                  to={`/provider/${p.id}`}
                  className={({ isActive }) =>
  `group block rounded-3xl transition-all duration-300 ${
    isActive
      ? "scale-[1.02]"
      : "hover:scale-[1.015]"
  }`
}
                >
                  {({ isActive }) => (
                    <div
  className="relative flex items-center gap-4 rounded-3xl px-5 py-5 transition-all duration-300"
  style={{
    background: isActive
      ? "linear-gradient(135deg,var(--accent-15),var(--accent-10))"
      : "var(--surface)",
    border: "1px solid var(--border)",
    boxShadow: isActive
      ? "0 10px 30px var(--accent-20)"
      : "none",
  }}
>
                      {isActive && (
                        <div className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-[var(--accent-400)]" />
                      )}

                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)]">
  <p.Icon className="h-7 w-7" />
</div>

                      <div className="flex-1">
                        <div className="font-semibold text-[var(--text)]">{p.name}</div>
                        <div
  className="text-xs"
  style={{
    color: "var(--text-muted)",
  }}
>
                          Official Cloud Updates
                        </div>
                      </div>
                    </div>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="my-8 h-px bg-gradient-to-r from-transparent via-[var(--border)] to-transparent" />

            <div className="rounded-3xl border border-[var(--border)] bg-gradient-to-br from-[var(--accent-15)] to-[var(--accent-10)] p-5 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-[var(--text-muted)]">
                    Platform
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-[var(--text)]">
                    All Systems Operational
                  </h3>
                </div>
                <div className="h-3 w-3 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50 animate-pulse" />
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[var(--text-secondary)]">Feeds</span>
                  <span className="font-medium text-[var(--text)]">Online</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[var(--text-secondary)]">Refresh</span>
                  <span className="font-medium text-[var(--text)]">Automatic</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[var(--text-secondary)]">Providers</span>
                  <span className="font-medium text-[var(--text)]">4 Active</span>
                </div>
              </div>
            </div>

            {/* Bottom padding so the last card isn't flush against the edge when scrolled */}
            <div className="h-4" />
          </div>
        )}
      </div>
</div>  );
}

export default Sidebar;
