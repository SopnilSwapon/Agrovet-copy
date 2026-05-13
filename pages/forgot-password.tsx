import {
  PASSWORD_RESET_EMAIL_KEY,
  passwordResetRequest,
} from "@/lib/passwordReset";
import type { ApiError } from "@/types/auth";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { SubmitErrorHandler, useForm } from "react-hook-form";
import { toast } from "react-toastify";

type ForgotPasswordFormValues = {
  email: string;
};

export default function ForgotPassword() {
  const router = useRouter();
  const [hasApiError, setHasApiError] = useState(false);
  const [apiErrorMessage, setApiErrorMessage] = useState("");
  const {
    register,
    handleSubmit,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async ({ email }: ForgotPasswordFormValues) => {
    try {
      setHasApiError(false);
      setApiErrorMessage("");
      await passwordResetRequest("/auth/employee/forgot-password", { email });
      localStorage.setItem(PASSWORD_RESET_EMAIL_KEY, email);
      toast.success("Otp sent successfully please checkout your email");
      router.push("/verify-otp");
    } catch (error) {
      const apiError = error as ApiError;
      const message = apiError.message || "Failed to send OTP.";
      setHasApiError(true);
      setApiErrorMessage(message);
      toast.error(message);
    }
  };

  const onInvalid: SubmitErrorHandler<ForgotPasswordFormValues> = (formErrors) => {
    setHasApiError(false);
    setApiErrorMessage("");
    toast.error(formErrors.email?.message || "Email is required");
  };

  const emailInputClass = `form-control form-control-lg w-full !rounded-md ${
    errors.email || hasApiError ? "!border-danger focus:!border-danger focus:!ring-danger/20" : ""
  }`;

  return (
    <div className="container">
      <div className="flex justify-center authentication authentication-basic items-center h-full text-defaultsize text-defaulttextcolor">
        <div className="grid grid-cols-12">
          <div className="xxl:col-span-4 xl:col-span-4 lg:col-span-4 md:col-span-3 sm:col-span-2"></div>
          <div className="xxl:col-span-4 xl:col-span-4 lg:col-span-4 md:col-span-6 sm:col-span-8 col-span-12">
         
            <div className="box !p-[3rem]">
                 <div className="mb-4 flex justify-center">
              <Image src="/assets/images/authentication/logo.png" height={120} width={120} alt="logo" />
            </div>
              <div className="box-body">
                <p className="h5 font-semibold mb-2 text-center">Forgot Password</p>
                <p className="mb-4 text-[#8c9097] dark:text-white/50 opacity-[0.7] font-normal text-center">Enter your email to receive an OTP.</p>
                <form className="grid grid-cols-12 gap-y-4" onSubmit={handleSubmit(onSubmit, onInvalid)}>
                  <div className="xl:col-span-12 col-span-12">
                    <label htmlFor="forgot-email" className="form-label text-default">Email</label>
                    <input
                      id="forgot-email"
                      type="email"
                      placeholder="user email"
                      className={emailInputClass}
                      {...register("email", {
                        required: "Email is required",
                        onChange: () => {
                          clearErrors("email");
                          setHasApiError(false);
                          setApiErrorMessage("");
                        },
                      })}
                    />
                    {errors.email ? <p className="text-danger text-xs mt-1">{errors.email.message}</p> : null}
                    {!errors.email && apiErrorMessage ? <p className="text-danger text-xs mt-1">{apiErrorMessage}</p> : null}
                  </div>
                  <div className="xl:col-span-12 col-span-12 grid mt-2">
                    <button type="submit" disabled={isSubmitting} className="ti-btn ti-btn-primary !bg-primary !text-white !font-medium disabled:opacity-70">
                      {isSubmitting ? "Sending..." : "Send OTP"}
                    </button>
                  </div>
                  <div className="xl:col-span-12 col-span-12 text-center">
                    <Link href="/" className="text-primary text-sm">Back to login</Link>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
