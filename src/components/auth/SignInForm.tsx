"use client";
import Checkbox from "@/components/form/input/Checkbox";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import Button from "@/components/ui/button/Button";
import { ChevronLeftIcon, EyeCloseIcon, EyeIcon } from "@/icons";
import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignInForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <div className="flex flex-col flex-1 lg:w-1/2 w-full">
      <div className="w-full max-w-md sm:pt-10 mx-auto mb-5">
        <Link
          href="/"
          className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
        >
          <ChevronLeftIcon />
          العودة إلى لوحة التحكم
        </Link>
      </div>
      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
        <div>
          <div className="mb-5 sm:mb-8">
            <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
              تسجيل الدخول
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              أدخل بريدك الإلكتروني وكلمة المرور لتسجيل الدخول.
            </p>
          </div>
          <div>
            <form
              onSubmit={async (event) => {
                event.preventDefault();
                if (loading) return;
                setError("");
                setLoading(true);
                try {
                  const controller = new AbortController();
                  const timeoutPromise = new Promise<never>((_, reject) => {
                    setTimeout(() => {
                      controller.abort();
                      reject(new Error("timeout"));
                    }, 12000);
                  });

                  const res = await Promise.race([
                    fetch("/api/auth/login", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      credentials: "include",
                      signal: controller.signal,
                      body: JSON.stringify({ email, password }),
                    }),
                    timeoutPromise,
                  ]);

                  let data: { error?: string; role?: string } | null = null;
                  try {
                    data = await res.json();
                  } catch {
                    data = null;
                  }

                  if (!res.ok) {
                    setError(data?.error || "فشل تسجيل الدخول.");
                    return;
                  }

                  if (data?.role && typeof window !== "undefined") {
                    localStorage.setItem("dms_role", data.role);
                  }

                  // Redirect after successful login; middleware will validate the session.
                  window.location.href = "/";
                } catch (err) {
                  if (err instanceof Error && err.message === "timeout") {
                    setError("انتهت مهلة الاتصال. تأكد أن السيرفر وقاعدة البيانات يعملان.");
                  } else {
                    setError("تعذر الاتصال بالخادم. تأكد أن السيرفر يعمل على نفس المنفذ.");
                  }
                } finally {
                  setLoading(false);
                }
              }}
            >
              <div className="space-y-6">
                <div>
                  <Label>
                    البريد الإلكتروني <span className="text-error-500">*</span>
                  </Label>
                  <Input
                    placeholder="example@domain.com"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </div>
                <div>
                  <Label>
                    كلمة المرور <span className="text-error-500">*</span>
                  </Label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="أدخل كلمة المرور"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                    />
                    <span
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2"
                    >
                      {showPassword ? (
                        <EyeIcon className="fill-gray-500 dark:fill-gray-400" />
                      ) : (
                        <EyeCloseIcon className="fill-gray-500 dark:fill-gray-400" />
                      )}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Checkbox checked={isChecked} onChange={setIsChecked} />
                    <span className="block font-normal text-gray-700 text-theme-sm dark:text-gray-400">
                      تذكرني
                    </span>
                  </div>
                  <Link
                    href="/reset-password"
                    className="text-sm text-brand-500 hover:text-brand-600 dark:text-brand-400"
                  >
                    هل نسيت كلمة المرور؟
                  </Link>
                </div>
                {error && <p className="text-sm text-error-500">{error}</p>}
                <div>
                  <Button className="w-full" size="sm" type="submit" disabled={loading}>
                    {loading ? "جارٍ الدخول..." : "تسجيل الدخول"}
                  </Button>
                </div>
              </div>
            </form>

            <div className="mt-5">
              <p className="text-sm font-normal text-center text-gray-700 dark:text-gray-400 sm:text-start">
                ليس لديك حساب؟{" "}
                <Link
                  href="/signup"
                  className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
                >
                  إنشاء حساب
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
