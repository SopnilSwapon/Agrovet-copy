"use client";

import { useMutation } from "@tanstack/react-query";
import { useAuthStore } from "@/store/global/auth";
import { useGlobalStore } from "@/store/global/store";
import type { LoginRequest, LoginResponse } from "@/types/auth";
import Fetch from "@/lib/Fetch";

export const QK_LOGIN = "login";

export default function useLogin() {
  const setTokens = useAuthStore((state) => state.setTokens);
  const setUserData = useGlobalStore((state) => state.setUserData);

  return useMutation({
    mutationKey: [QK_LOGIN],
    mutationFn: async (params: LoginRequest) =>
      await Fetch<LoginResponse>({
        method: "POST",
        url: `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/employee/login`,
        body: params,
        skipAuthRedirect: true,
      }),
    onSuccess: (data) => {
      const employee = data.employee ?? data.data?.employee;
      const accessToken = data.access_token ?? data.data?.access_token ?? null;
      const refreshToken = data.refresh_token ?? data.data?.refresh_token ?? null;

      if (!employee || !accessToken || !refreshToken) {
        throw new Error("Login response is missing user or token data.");
      }

      setUserData({
        userId: employee.id,
        uuid: employee.uuid,
        branchIds: employee.branch_ids,
        name: employee.name,
        email: employee.email,
        mobile: employee.mobile,
        roleId: employee.role_id,
        role: employee.role,
        roleName: employee.role_name,
        permissions: employee.permissions,
        picture: employee.picture,
        isActive: employee.isActive,
        isVerified: employee.isVerified,
      });

      setTokens(accessToken, refreshToken);
    },
  });
}
