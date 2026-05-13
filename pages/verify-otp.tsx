import {
  PASSWORD_RESET_EMAIL_KEY,
  PASSWORD_RESET_TOKEN_KEY,
  passwordResetRequest,
} from "@/lib/passwordReset";
import type { ApiError } from "@/types/auth";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { SubmitErrorHandler, useForm } from "react-hook-form";
import { toast } from "react-toastify";

type VerifyOtpFormValues = {
  otp: string;
};

export default function VerifyOtp() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [hasApiError, setHasApiError] = useState(false);
  const [apiErrorMessage, setApiErrorMessage] = useState("");
  const {
    register,
    handleSubmit,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<VerifyOtpFormValues>({
    defaultValues: {
      otp: "",
    },
  });

  useEffect(() => {
    const savedEmail = localStorage.getItem(PASSWORD_RESET_EMAIL_KEY);

    if (!savedEmail) {
      router.replace("/forgot-password");
      return;
    }

    setEmail(savedEmail);
  }, [router]);

  const onSubmit = async ({ otp }: VerifyOtpFormValues) => {
    try {
      setHasApiError(false);
      setApiErrorMessage("");
      const data = await passwordResetRequest("/auth/employee/verify-otp", {
        email,
        otp,
      });

      if (!data.reset_token) {
        throw { message: "Reset token missing from response." };
      }

      localStorage.setItem(PASSWORD_RESET_TOKEN_KEY, data.reset_token);
      toast.success("OTP verified successfully");
      router.push("/reset-password");
    } catch (error) {
      const apiError = error as ApiError;
      const message = apiError.message || "OTP verification failed.";
      setHasApiError(true);
      setApiErrorMessage(message);
      toast.error(message);
    }
  };

  const onInvalid: SubmitErrorHandler<VerifyOtpFormValues> = (formErrors) => {
    setHasApiError(false);
    setApiErrorMessage("");
    toast.error(formErrors.otp?.message || "OTP is required");
  };

  const otpInputClass = `form-control form-control-lg w-full !rounded-md ${
    errors.otp || hasApiError ? "!border-danger focus:!border-danger focus:!ring-danger/20" : ""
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
                <p className="h5 font-semibold mb-2 text-center">Verify OTP</p>
                <p className="mb-4 text-[#8c9097] dark:text-white/50 opacity-[0.7] font-normal text-center">Enter the OTP from your email.</p>
                <form className="grid grid-cols-12 gap-y-4" onSubmit={handleSubmit(onSubmit, onInvalid)}>
                  <div className="xl:col-span-12 col-span-12">
                    <label htmlFor="verify-otp" className="form-label text-default">OTP</label>
                    <input
                      id="verify-otp"
                      type="text"
                      placeholder="enter otp"
                      className={otpInputClass}
                      {...register("otp", {
                        required: "OTP is required",
                        onChange: () => {
                          clearErrors("otp");
                          setHasApiError(false);
                          setApiErrorMessage("");
                        },
                      })}
                    />
                    {errors.otp ? <p className="text-danger text-xs mt-1">{errors.otp.message}</p> : null}
                    {!errors.otp && apiErrorMessage ? <p className="text-danger text-xs mt-1">{apiErrorMessage}</p> : null}
                  </div>
                  <div className="xl:col-span-12 col-span-12 grid mt-2">
                    <button type="submit" disabled={isSubmitting || !email} className="ti-btn ti-btn-primary !bg-primary !text-white !font-medium disabled:opacity-70">
                      {isSubmitting ? "Verifying..." : "Verify OTP"}
                    </button>
                  </div>
                  <div className="xl:col-span-12 col-span-12 text-center">
                    <Link href="/forgot-password" className="text-primary text-sm">Use another email</Link>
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
