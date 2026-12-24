import { Link, Outlet } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { useAuth } from "@/shared/auth";
import { APP_VERSION } from "@/shared/config";
import { LanguageSwitcher } from "@/shared/i18n";
import { reportError } from "@/shared/lib";
import { Button } from "./button";

export function AppLayout() {
  const { user, isAuthenticated, logout } = useAuth();
  const { t } = useTranslation();
  // 後端沒確認登出時 store 仍是已登入:要讓使用者知道,不能悄悄吞掉 rejection
  function handleLogout() {
    logout().catch((err: unknown) => {
      reportError(err, { source: "logout" });
      toast.error(t("common.logoutFailed"));
    });
  }
  return (
    <div className="min-h-screen flex flex-col">
      {/* 品牌色帶:整個 App 唯一大面積用主色的地方,其餘畫面維持中性 */}
      <header className="flex h-14 items-center justify-between bg-primary px-4 text-primary-foreground sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2.5 rounded-sm font-semibold tracking-tight focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none"
        >
          {/* 品牌標誌的佔位:換成專案 logo */}
          <span aria-hidden className="size-3.5 rounded-[3px] bg-ring" />
          {t("common.appName")}
        </Link>
        <div className="flex items-center gap-3">
          <LanguageSwitcher className="border-primary-foreground/25 bg-transparent text-primary-foreground [&>option]:text-foreground" />
          {isAuthenticated && (
            <>
              <span className="text-sm text-primary-foreground/75">{user?.name}</span>
              <Button size="sm" variant="secondary" onClick={handleLogout}>
                {t("common.logout")}
              </Button>
            </>
          )}
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="px-4 py-3 text-center text-xs text-muted-foreground sm:px-6">
        <Link
          to="/changelog"
          className="rounded-sm hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none"
        >
          {t("common.version", { version: APP_VERSION })}
        </Link>
      </footer>
    </div>
  );
}
