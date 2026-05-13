"use client";

import { create } from "zustand";
import { createJSONStorage, devtools, persist } from "zustand/middleware";

interface GlobalState {
  userId: number | null;
  uuid: string;
  branchIds: number[];
  name: string;
  email: string;
  mobile: string;
  roleId: number | null;
  role: string;
  roleName: string;
  permissions: string[];
  picture: string;
  isActive: boolean;
  isVerified: boolean;
}

interface GlobalActions {
  setUserData: (data: Partial<GlobalState>) => void;
  hasPermission: (permission: string) => boolean;
  hasRole: (role: string) => boolean;
  clearState: () => void;
}

const initialState: GlobalState = {
  userId: null,
  uuid: "",
  branchIds: [],
  name: "",
  email: "",
  mobile: "",
  roleId: null,
  role: "",
  roleName: "",
  permissions: [],
  picture: "",
  isActive: false,
  isVerified: false,
};

export const useGlobalStore = create<GlobalState & GlobalActions>()(
  persist(
    devtools((set, get) => ({
      ...initialState,

      setUserData: (data) => {
        set((state) => ({
          ...state,
          ...data,
        }));
      },

      hasPermission: (permission) => get().permissions.includes(permission),

      hasRole: (role) => get().role === role,

      clearState: () => set(initialState),
    })),
    {
      name: "user-data",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
