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

type ResetPasswordFormValues = {
  new_password: string;
  confirm_password: string;
};

export default function ResetPassword() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [hasApiError, setHasApiError] = useState(false);
  const [apiErrorMessage, setApiErrorMessage] = useState("");
  const {
    register,
    handleSubmit,
    clearErrors,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    defaultValues: {
      new_password: "",
      confirm_password: "",
    },
  });

  useEffect(() => {
    const savedEmail = localStorage.getItem(PASSWORD_RESET_EMAIL_KEY);
    const savedResetToken = localStorage.getItem(PASSWORD_RESET_TOKEN_KEY);

    if (!savedEmail || !savedResetToken) {
      router.replace("/forgot-password");
      return;
    }

    setEmail(savedEmail);
    setResetToken(savedResetToken);
  }, [router]);

  const onSubmit = async ({ new_password, confirm_password }: ResetPasswordFormValues) => {
    try {
      setHasApiError(false);
      setApiErrorMessage("");
      await passwordResetRequest("/auth/employee/reset-password", {
        confirm_password,
        email,
        new_password,
        reset_token: resetToken,
      });

      localStorage.removeItem(PASSWORD_RESET_EMAIL_KEY);
      localStorage.removeItem(PASSWORD_RESET_TOKEN_KEY);
      toast.success("Password reset successfully");
      router.push("/");
    } catch (error) {
      const apiError = error as ApiError;
      const message = apiError.message || "Password reset failed.";
      setHasApiError(true);
      setApiErrorMessage(message);
      toast.error(message);
    }
  };

  const onInvalid: SubmitErrorHandler<ResetPasswordFormValues> = (formErrors) => {
    setHasApiError(false);
    setApiErrorMessage("");
    const firstError =
      formErrors.new_password?.message ||
      formErrors.confirm_password?.message ||
      "Please fill in the required fields.";

    toast.error(firstError);
  };

  const newPasswordInputClass = `form-control form-control-lg w-full !rounded-md ${
    errors.new_password || hasApiError ? "!border-danger focus:!border-danger focus:!ring-danger/20" : ""
  }`;
  const confirmPasswordInputClass = `form-control form-control-lg w-full !rounded-md ${
    errors.confirm_password || hasApiError ? "!border-danger focus:!border-danger focus:!ring-danger/20" : ""
  }`;

  return (
    <div className="container">
      <div className="flex justify-center authentication authentication-basic items-center h-full text-defaultsize text-defaulttextcolor">
        <div className="grid grid-cols-12">
          <div className="xxl:col-span-4 xl:col-span-4 lg:col-span-4 md:col-span-3 sm:col-span-2"></div>
          <div className="xxl:col-span-4 xl:col-span-4 lg:col-span-4 md:col-span-6 sm:col-span-8 col-span-12">
            <div className="my-[2.5rem] flex justify-center">
              <Image src="/assets/images/authentication/logo.png" height={120} width={120} alt="logo" />
            </div>
            <div className="box !p-[3rem]">
              <div className="box-body">
                <p className="h5 font-semibold mb-2 text-center">Reset Password</p>
                <p className="mb-4 text-[#8c9097] dark:text-white/50 opacity-[0.7] font-normal text-center">Create your new password.</p>
                <form className="grid grid-cols-12 gap-y-4" onSubmit={handleSubmit(onSubmit, onInvalid)}>
                  <div className="xl:col-span-12 col-span-12">
                    <label htmlFor="new-password" className="form-label text-default">New Password</label>
                    <input
                      id="new-password"
                      type="password"
                      placeholder="new password"
                      className={newPasswordInputClass}
                      {...register("new_password", {
                        required: "New password is required",
                        onChange: () => {
                          clearErrors("new_password");
                          setHasApiError(false);
                          setApiErrorMessage("");
                        },
                      })}
                    />
                    {errors.new_password ? <p className="text-danger text-xs mt-1">{errors.new_password.message}</p> : null}
                    {!errors.new_password && apiErrorMessage ? <p className="text-danger text-xs mt-1">{apiErrorMessage}</p> : null}
                  </div>
                  <div className="xl:col-span-12 col-span-12">
                    <label htmlFor="confirm-password" className="form-label text-default">Confirm Password</label>
                    <input
                      id="confirm-password"
                      type="password"
                      placeholder="confirm password"
                      className={confirmPasswordInputClass}
                      {...register("confirm_password", {
                        required: "Confirm password is required",
                        validate: (value) =>
                          value === watch("new_password") || "Passwords do not match",
                        onChange: () => {
                          clearErrors("confirm_password");
                          setHasApiError(false);
                          setApiErrorMessage("");
                        },
                      })}
                    />
                    {errors.confirm_password ? <p className="text-danger text-xs mt-1">{errors.confirm_password.message}</p> : null}
                    {!errors.confirm_password && apiErrorMessage ? <p className="text-danger text-xs mt-1">{apiErrorMessage}</p> : null}
                  </div>
                  <div className="xl:col-span-12 col-span-12 grid mt-2">
                    <button type="submit" disabled={isSubmitting || !email || !resetToken} className="ti-btn ti-btn-primary !bg-primary !text-white !font-medium disabled:opacity-70">
                      {isSubmitting ? "Resetting..." : "Reset Password"}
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
