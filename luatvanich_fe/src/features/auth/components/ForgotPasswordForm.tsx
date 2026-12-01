"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Mail,
  KeyRound,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  ArrowLeft,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { extractErrorMessage } from "@/lib/axios";
import { AuthCard } from "./AuthCard";
import { LOGIN_PATH } from "../constants/auth.constants";
import {
  forgotPasswordSchema,
  verifyOtpSchema,
  resetPasswordSchema,
  type ForgotPasswordInput,
  type VerifyOtpInput,
  type ResetPasswordInput,
} from "../schemas/auth.schema";
import {
  useForgotPassword,
  useVerifyResetOtp,
  useResetPassword,
} from "../queries/useAuthQuery";

type Step = "email" | "otp" | "reset";

export function ForgotPasswordForm() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const [showNewPwd, setShowNewPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);

  const forgotMutation = useForgotPassword();
  const verifyMutation = useVerifyResetOtp();
  const resetMutation = useResetPassword();

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const emailForm = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const otpForm = useForm<VerifyOtpInput>({
    resolver: zodResolver(verifyOtpSchema),
    defaultValues: { otp: "" },
  });

  const resetForm = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { newPassword: "", confirmPassword: "" },
  });

  const handleSendOtp = (values: ForgotPasswordInput) => {
    const cleanEmail = values.email.trim().toLowerCase();
    forgotMutation.mutate(cleanEmail, {
      onSuccess: () => {
        setEmail(cleanEmail);
        setCooldown(60);
        setStep("otp");
      },
    });
  };

  const handleResendOtp = () => {
    if (!email || cooldown > 0 || forgotMutation.isPending) return;
    forgotMutation.mutate(email, {
      onSuccess: () => setCooldown(60),
    });
  };

  const handleVerifyOtp = (values: VerifyOtpInput) => {
    verifyMutation.mutate(
      { email, otp: values.otp.trim() },
      {
        onSuccess: () => {
          setOtp(values.otp.trim());
          setStep("reset");
        },
      },
    );
  };

  const handleResetPassword = (values: ResetPasswordInput) => {
    resetMutation.mutate(
      { email, otp, newPassword: values.newPassword },
      {
        onSuccess: () => {
          router.replace(`${LOGIN_PATH}?reason=password_reset`);
        },
      },
    );
  };

  const stepDescriptions: Record<Step, string> = {
    email: "Nhập địa chỉ Gmail/Email tài khoản quản trị để nhận mã OTP 6 số",
    otp: `Nhập mã OTP 6 số đã gửi tới ${email}`,
    reset: "Thiết lập mật khẩu mới cho tài khoản quản trị của bạn",
  };

  const activeError =
    (step === "email" && forgotMutation.isError && forgotMutation.error) ||
    (step === "otp" && verifyMutation.isError && verifyMutation.error) ||
    (step === "reset" && resetMutation.isError && resetMutation.error) ||
    null;

  return (
    <AuthCard
      title="Khôi phục mật khẩu"
      description={stepDescriptions[step]}
      footer={
        <Link
          href={LOGIN_PATH}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-vanich-navy-deep hover:text-vanich-red-deep transition-colors"
        >
          <ArrowLeft className="size-3.5" />
          <span>Quay lại đăng nhập</span>
        </Link>
      }
    >
      {/* Step indicator */}
      <div className="flex items-center justify-between gap-2 mb-5 text-[11px] font-semibold">
        {[
          { key: "email", label: "1. Email" },
          { key: "otp", label: "2. Mã OTP" },
          { key: "reset", label: "3. Mật khẩu mới" },
        ].map((item, idx) => {
          const stepOrder = { email: 0, otp: 1, reset: 2 };
          const currentIdx = stepOrder[step];
          const isDone = idx < currentIdx;
          const isActive = idx === currentIdx;
          return (
            <div
              key={item.key}
              className={`flex-1 flex items-center justify-center gap-1 py-1.5 border-b-2 transition-colors ${
                isActive
                  ? "border-vanich-red-deep text-vanich-red-deep"
                  : isDone
                    ? "border-emerald-600 text-emerald-700"
                    : "border-slate-200 text-slate-400"
              }`}
            >
              {isDone && <CheckCircle2 className="size-3" />}
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>

      {activeError && (
        <div
          role="alert"
          className="mb-4 flex items-start gap-2.5 border border-vanich-red/30 bg-vanich-red/10 p-3 text-xs text-vanich-red"
        >
          <AlertCircle className="size-4 shrink-0 mt-0.5" />
          <span className="font-medium">
            {extractErrorMessage(activeError, "Đã xảy ra lỗi, vui lòng thử lại.")}
          </span>
        </div>
      )}

      {/* BƯỚC 1: NHẬP EMAIL */}
      {step === "email" && (
        <form onSubmit={emailForm.handleSubmit(handleSendOtp)} className="space-y-4" noValidate>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-vanich-navy-deep">
              Email quản trị (Gmail)
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                type="email"
                autoComplete="email"
                placeholder="admin@gmail.com"
                className="pl-9 text-sm h-10 border-[#e0d6be] focus:border-vanich-gold focus:ring-vanich-gold/20 bg-white rounded-none"
                {...emailForm.register("email")}
              />
            </div>
            {emailForm.formState.errors.email && (
              <p className="text-[11px] text-vanich-red font-medium">
                {emailForm.formState.errors.email.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            disabled={forgotMutation.isPending}
            className="w-full h-11 font-sans font-semibold bg-gradient-to-r from-vanich-navy-deep via-[#11244d] to-vanich-navy-deep border border-vanich-gold/50 hover:border-vanich-gold-light text-vanich-gold-light hover:text-white shadow-lg shadow-vanich-navy-deep/25 transition-all rounded-none"
          >
            {forgotMutation.isPending ? (
              <>
                <Loader2 className="size-4 animate-spin text-vanich-gold-light" />
                <span>Đang gửi mã OTP...</span>
              </>
            ) : (
              <span className="tracking-wide uppercase text-xs">Gửi mã OTP qua Email</span>
            )}
          </Button>
        </form>
      )}

      {/* BƯỚC 2: NHẬP MÃ OTP 6 SỐ */}
      {step === "otp" && (
        <form onSubmit={otpForm.handleSubmit(handleVerifyOtp)} className="space-y-4" noValidate>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-vanich-navy-deep">
                Mã xác thực OTP (6 chữ số)
              </label>
              <button
                type="button"
                onClick={() => setStep("email")}
                className="text-[11px] text-slate-500 hover:text-vanich-navy-deep underline cursor-pointer"
              >
                Đổi email
              </button>
            </div>
            <div className="relative">
              <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="000000"
                className="pl-9 text-center text-base font-bold tracking-[0.5em] h-11 border-[#e0d6be] focus:border-vanich-gold focus:ring-vanich-gold/20 bg-white rounded-none"
                {...otpForm.register("otp")}
              />
            </div>
            {otpForm.formState.errors.otp && (
              <p className="text-[11px] text-vanich-red font-medium">
                {otpForm.formState.errors.otp.message}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">Không nhận được mã?</span>
            <button
              type="button"
              onClick={handleResendOtp}
              disabled={cooldown > 0 || forgotMutation.isPending}
              className="font-semibold text-vanich-red-deep hover:underline disabled:text-slate-400 disabled:no-underline cursor-pointer"
            >
              {cooldown > 0 ? `Gửi lại sau ${cooldown}s` : "Gửi lại mã OTP"}
            </button>
          </div>

          <Button
            type="submit"
            disabled={verifyMutation.isPending}
            className="w-full h-11 font-sans font-semibold bg-gradient-to-r from-vanich-navy-deep via-[#11244d] to-vanich-navy-deep border border-vanich-gold/50 hover:border-vanich-gold-light text-vanich-gold-light hover:text-white shadow-lg shadow-vanich-navy-deep/25 transition-all rounded-none"
          >
            {verifyMutation.isPending ? (
              <>
                <Loader2 className="size-4 animate-spin text-vanich-gold-light" />
                <span>Đang kiểm tra OTP...</span>
              </>
            ) : (
              <span className="tracking-wide uppercase text-xs">Xác nhận mã OTP</span>
            )}
          </Button>
        </form>
      )}

      {/* BƯỚC 3: ĐẶT MẬT KHẨU MỚI */}
      {step === "reset" && (
        <form onSubmit={resetForm.handleSubmit(handleResetPassword)} className="space-y-4" noValidate>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-vanich-navy-deep">
              Mật khẩu mới (tối thiểu 8 ký tự)
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                type={showNewPwd ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Nhập mật khẩu mới"
                className="pl-9 pr-10 text-sm h-10 border-[#e0d6be] focus:border-vanich-gold focus:ring-vanich-gold/20 bg-white rounded-none"
                {...resetForm.register("newPassword")}
              />
              <button
                type="button"
                onClick={() => setShowNewPwd((p) => !p)}
                tabIndex={-1}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-vanich-navy-deep"
              >
                {showNewPwd ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            {resetForm.formState.errors.newPassword && (
              <p className="text-[11px] text-vanich-red font-medium">
                {resetForm.formState.errors.newPassword.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-vanich-navy-deep">
              Xác nhận mật khẩu mới
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                type={showConfirmPwd ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Nhập lại mật khẩu mới"
                className="pl-9 pr-10 text-sm h-10 border-[#e0d6be] focus:border-vanich-gold focus:ring-vanich-gold/20 bg-white rounded-none"
                {...resetForm.register("confirmPassword")}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPwd((p) => !p)}
                tabIndex={-1}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-vanich-navy-deep"
              >
                {showConfirmPwd ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            {resetForm.formState.errors.confirmPassword && (
              <p className="text-[11px] text-vanich-red font-medium">
                {resetForm.formState.errors.confirmPassword.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            disabled={resetMutation.isPending}
            className="w-full h-11 font-sans font-semibold bg-gradient-to-r from-vanich-navy-deep via-[#11244d] to-vanich-navy-deep border border-vanich-gold/50 hover:border-vanich-gold-light text-vanich-gold-light hover:text-white shadow-lg shadow-vanich-navy-deep/25 transition-all rounded-none"
          >
            {resetMutation.isPending ? (
              <>
                <Loader2 className="size-4 animate-spin text-vanich-gold-light" />
                <span>Đang cập nhật mật khẩu...</span>
              </>
            ) : (
              <span className="tracking-wide uppercase text-xs">Đặt lại mật khẩu</span>
            )}
          </Button>
        </form>
      )}
    </AuthCard>
  );
}
