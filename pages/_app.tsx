import '../styles/globals.scss';
import ContentLayout from '../shared/layout-components/layout/content-layout';
import Authenticationlayout from "../shared/layout-components/layout/authentication-layout";
import Landinglayout from '@/shared/layout-components/layout/landing-layout';
import { QUERY_CLIENT } from '@/lib/constants';
import { tryRefreshToken } from '@/lib/refreshToken';
import { useAuthStore } from '@/store/global/auth';
import { useGlobalStore } from '@/store/global/store';
import { QueryClientProvider } from '@tanstack/react-query';
import { useRouter } from 'next/router';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { ToastContainer } from 'react-toastify';

const layouts:any = {

  Contentlayout: ContentLayout,
  Landinglayout: Landinglayout,
  Authenticationlayout: Authenticationlayout,

};

function AuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const accessToken = useAuthStore((state) => state.accessToken);
  const refreshToken = useAuthStore((state) => state.refreshToken);
  const setTokens = useAuthStore((state) => state.setTokens);
  const clearAccessToken = useAuthStore((state) => state.clearAccessToken);
  const clearState = useGlobalStore((state) => state.clearState);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [hasTriedRefresh, setHasTriedRefresh] = useState(false);

  useEffect(() => {
    const unsubscribe = useAuthStore.persist.onFinishHydration(() => {
      setIsAuthReady(true);
    });

    setIsAuthReady(useAuthStore.persist.hasHydrated());

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!isAuthReady || accessToken || isRefreshing || hasTriedRefresh) {
      return;
    }

    if (!refreshToken) {
      router.replace("/");
      return;
    }

    const refreshAccessToken = async () => {
      setIsRefreshing(true);
      setHasTriedRefresh(true);

      const refreshed = await tryRefreshToken({
        refreshToken,
        setTokens,
      });

      setIsRefreshing(false);

      if (!refreshed) {
        clearAccessToken();
        clearState();
        localStorage.removeItem("auth-data");
        localStorage.removeItem("user-data");
        window.location.replace("/");
      }
    };

    refreshAccessToken();
  }, [
    accessToken,
    clearAccessToken,
    clearState,
    hasTriedRefresh,
    isAuthReady,
    isRefreshing,
    refreshToken,
    router,
    setTokens,
  ]);

  if (!isAuthReady || isRefreshing) {
    return null;
  }

  if (!accessToken) {
    router.replace("/");
    return null;
  }

  return <>{children}</>;
}

function MyApp({ Component, pageProps }:any) {
  const router = useRouter();
  const Layout = layouts[Component.layout] || (({ children }: any) => <>{children}</>);
  const isProtectedRoute = router.pathname.startsWith("/components");

  return (
    <QueryClientProvider client={QUERY_CLIENT}>
      {isProtectedRoute ? (
        <AuthGuard>
          <Layout>
            <Component {...pageProps} />
          </Layout>
        </AuthGuard>
      ) : (
        <Layout>
          <Component {...pageProps} />
        </Layout>
      )}
      <ToastContainer position="top-right" autoClose={3000} newestOnTop closeOnClick pauseOnHover />
    </QueryClientProvider>
    
  )
}

export default MyApp;
