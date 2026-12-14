import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { FaArrowRight, FaThLarge, FaLock } from "react-icons/fa";
import { apiRequest } from "@/lib/recruitment/client";
import BrandLogo from "@/components/admin/BrandLogo";
import PasswordField from "@/components/admin/PasswordField";
import a from "@/styles/Admin.module.css";
import s from "@/styles/Recruitment.module.css";

export default function AdminLogin() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      await apiRequest("/api/admin/login", {
        method: "POST",
        body: JSON.stringify({
          email: values.get("email"),
          password: values.get("password"),
        }),
      });
      await router.replace("/admin");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={`${s.scope} ${a.root} ${a.loginPage}`}>
      <Head>
        <title>Admin login | Pranto Agro</title>
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      <header className={a.loginHeader}>
        <div className={a.brandLockup}>
          <BrandLogo />
          <div>
            <strong>Pranto ARDI</strong>
            <span>Administration</span>
          </div>
        </div>
        <Link href="/" className={a.loginHome}>
          Visit website <FaArrowRight />
        </Link>
      </header>
      <main className={a.loginMain}>
        <div className={a.loginContent}>
          <div className={a.loginEyebrow}>
            <FaThLarge />
            PRANTO WORKSPACE
          </div>
          <h1>Sign in</h1>
          <p className={a.loginSubtitle}>Pranto Agro Administration</p>
          {error && (
            <p role="alert" className={s.error}>
              {error}
            </p>
          )}
          <form onSubmit={submit} className={a.loginForm}>
            <label className={a.field}>
              Email address
              <input
                className={a.input}
                name="email"
                type="email"
                autoComplete="username"
                required
                disabled={busy}
              />
            </label>
            <PasswordField
              name="password"
              autoComplete="current-password"
              required
              disabled={busy}
            />
            <button className={s.button} disabled={busy}>
              {busy ? "Please wait..." : "Sign in"}
              <FaArrowRight />
            </button>
          </form>
          <div className={a.loginSecurity}>
            <FaLock />
            Private workspace
          </div>
        </div>
      </main>
      <footer className={a.loginFooter}>
        <Link href="/">Pranto Agro Research & Development Initiatives</Link>
      </footer>
    </div>
  );
}
AdminLogin.adminPage = true;
