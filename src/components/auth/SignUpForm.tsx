"use client";
import Checkbox from "@/components/form/input/Checkbox";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import { ChevronLeftIcon, EyeCloseIcon, EyeIcon } from "@/icons";
import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignUpForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <div className="flex flex-col flex-1 lg:w-1/2 w-full overflow-y-auto no-scrollbar">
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
              إنشاء حساب
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              هذه الصفحة مخصصة لإنشاء الحساب الأول (Admin). بعد ذلك يتم إنشاء المستخدمين من داخل النظام.
            </p>
          </div>
          <div>
            <form
              onSubmit={async (event) => {
                event.preventDefault();
                if (!isChecked) {
                  setError("يجب الموافقة على الشروط.");
                  return;
                }
                setError("");
                setSuccess("");
                setLoading(true);
                try {
                  const res = await fetch("/api/auth/register", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    credentials: "include",
                    body: JSON.stringify({ name, email, password }),
                  });
                  if (!res.ok) {
                    const data = await res.json();
                    setError(data.error || "فشل إنشاء الحساب.");
                    return;
                  }
                  setSuccess("تم إنشاء الحساب. يمكنك تسجيل الدخول الآن.");
                  setTimeout(() => router.push("/signin"), 800);
                } catch {
                  setError("حدث خطأ غير متوقع.");
                } finally {
                  setLoading(false);
                }
              }}
            >
              <div className="space-y-5">
                <div>
                  <Label>
                    الاسم الكامل <span className="text-error-500">*</span>
                  </Label>
                  <Input
                    type="text"
                    placeholder="أدخل الاسم الكامل"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </div>
                <div>
                  <Label>
                    البريد الإلكتروني <span className="text-error-500">*</span>
                  </Label>
                  <Input
                    type="email"
                    placeholder="example@domain.com"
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
                      placeholder="أدخل كلمة المرور"
                      type={showPassword ? "text" : "password"}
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
                <div className="flex items-center gap-3">
                  <Checkbox className="w-5 h-5" checked={isChecked} onChange={setIsChecked} />
                  <p className="inline-block font-normal text-gray-500 dark:text-gray-400">
                    بإنشاء حساب، فإنك توافق على
                    <span className="text-gray-800 dark:text-white/90"> الشروط والأحكام</span> و
                    <span className="text-gray-800 dark:text-white"> سياسة الخصوصية</span>
                  </p>
                </div>
                {error && <p className="text-sm text-error-500">{error}</p>}
                {success && <p className="text-sm text-success-500">{success}</p>}
                <div>
                  <button
                    type="submit"
                    className="flex items-center justify-center w-full px-4 py-3 text-sm font-medium text-white transition rounded-lg bg-brand-500 shadow-theme-xs hover:bg-brand-600 disabled:bg-gray-300"
                    disabled={loading}
                  >
                    {loading ? "جارٍ الإنشاء..." : "إنشاء حساب"}
                  </button>
                </div>
              </div>
            </form>

            <div className="mt-5">
              <p className="text-sm font-normal text-center text-gray-700 dark:text-gray-400 sm:text-start">
                لديك حساب بالفعل؟
                <Link
                  href="/signin"
                  className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
                >
                  تسجيل الدخول
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
