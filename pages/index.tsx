
import { basePath } from "@/next.config";
import useLogin from "@/hooks/useLogin";
import { useAuthStore } from "@/store/global/auth";
import type { ApiError } from "@/types/auth";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { Fragment, useEffect, useState } from "react";
import { SubmitErrorHandler, useForm } from "react-hook-form";
import Image from "next/image";
import { toast } from "react-toastify";
type SignInFormValues = {
  email: string;
  password: string;
  remember: boolean;
};

export default function SignIn () {

  const [passwordShow, setPasswordShow] = useState(false);
  const router = useRouter();
  const accessToken = useAuthStore((state) => state.accessToken);
  const login = useLogin();
  const {
    register,
    handleSubmit,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormValues>({
    defaultValues: {
      email: "",
      password: "",
      remember: false,
    },
  });

  useEffect(() => {
    if (accessToken) {
      router.replace("/components/dashboards/crm/");
    }
  }, [accessToken, router]);

  const onSubmit = async ({ email, password }: SignInFormValues) => {
    try {
      await login.mutateAsync({ email, password });
      toast.success("Login successful");
      router.push("/components/dashboards/crm/");
    } catch (error) {
      const apiError = error as ApiError;
      toast.error(apiError.message || "Login failed. Please try again.");
    }
  };

  const onInvalid: SubmitErrorHandler<SignInFormValues> = (formErrors) => {
    const firstError = formErrors.email?.message || formErrors.password?.message || "Please fill in the required fields.";

    toast.error(firstError);
  };

  const loginError = login.error as ApiError | null;
  const hasLoginError = Boolean(loginError);
  const emailInputClass = `form-control form-control-lg w-full !rounded-md ${
    errors.email || hasLoginError ? "!border-danger focus:!border-danger focus:!ring-danger/20" : ""
  }`;
  const passwordInputClass = `form-control form-control-lg !rounded-s-md ${
    errors.password || hasLoginError ? "!border-danger focus:!border-danger focus:!ring-danger/20" : ""
  }`;

  let loader = <div role="status"> <svg aria-hidden="true" className="inline w-4 h-4 mr-2 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" /><path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" /></svg><span className="sr-only">Loading...</span></div>;

  return (
    <Fragment>
      <div className="container">
        <div className="flex justify-center authentication authentication-basic items-center h-full text-defaultsize text-defaulttextcolor">
          <div className="grid grid-cols-12">
            <div className="xxl:col-span-4 xl:col-span-4 lg:col-span-4 md:col-span-3 sm:col-span-2"></div>
            <div className="xxl:col-span-4 xl:col-span-4 lg:col-span-4 md:col-span-6 sm:col-span-8 col-span-12">
             
             
              <div className="box !p-[3rem]" >
                <nav className="!block px-6  mx-auto firebase-data" aria-label="Tabs" role="tablist">
                   <div className="mb-4 flex justify-center">
                  <Image src={"/assets/images/authentication/logo.png"} height={120} width={120} alt="logo"/>
              </div>
                </nav>
                
                <div className="box-body" id="pills-with-brand-color-01" role="tabpanel" aria-labelledby="pills-with-brand-color-item-1">
                
                  <p className="h5 font-semibold mb-2 text-center">Sign In</p>
                 
                  
                  <p className="mb-4 text-[#8c9097] dark:text-white/50 opacity-[0.7] font-normal text-center">Welcome back Jhon !</p>
                  <form className="grid grid-cols-12 gap-y-4" onSubmit={handleSubmit(onSubmit, onInvalid)}>
                    <div className="xl:col-span-12 col-span-12">
                      <label htmlFor="signin-email" className="form-label text-default">Email</label>
                      <input type="email" placeholder="user email" className={emailInputClass} id="signin-email" {...register("email", {
                        required: "Email is required",
                        onChange: () => {
                          clearErrors("email");
                          login.reset();
                        },
                      })}/>
                      {errors.email ? <p className="text-danger text-xs mt-1">{errors.email.message}</p> : null}
                    </div>
                    <div className="xl:col-span-12 col-span-12 mb-2">
                      <label htmlFor="signin-password" className="form-label text-default block">Password<Link href="/forgot-password" className="float-right text-danger">Forget password ?</Link></label>
                      <div className="input-group">
                        <input type={(passwordShow) ? 'text' : "password"} className={passwordInputClass} id="signin-password" placeholder="password" {...register("password", {
                          required: "Password is required",
                          onChange: () => {
                            clearErrors("password");
                            login.reset();
                          },
                        })} />
                        <button onClick={() => setPasswordShow(!passwordShow)} aria-label="button" className="ti-btn ti-btn-light !rounded-s-none !mb-0" type="button" id="button-addon2"><i className={`${passwordShow ? 'ri-eye-line' : 'ri-eye-off-line'} align-middle`}></i></button>
                      </div>
                      {errors.password ? <p className="text-danger text-xs mt-1">{errors.password.message}</p> : null}
                      <div className="mt-2">
                        <div className="form-check !ps-0">
                          <input className="form-check-input" type="checkbox" id="defaultCheck1" {...register("remember")} />
                          <label className="form-check-label text-[#8c9097] dark:text-white/50 font-normal" htmlFor="defaultCheck1">
                            Remember password ?
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="xl:col-span-12 col-span-12 grid mt-2">
                      <button type="submit" disabled={isSubmitting || login.isPending} className="ti-btn ti-btn-primary !bg-primary !text-white !font-medium disabled:opacity-70">
                        {isSubmitting || login.isPending ? loader : "Sign In"}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};
