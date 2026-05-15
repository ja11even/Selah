import { Routes, Route } from "react-router-dom";
import LandingPage from "./Pages/LandingPage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { GlobalStyles } from "./Styles/GlobalStyles";
import AppLayout from "./AppLayout";
import { createSyncStoragePersister } from "@tanstack/query-sync-storage-persister";
import { persistQueryClient } from "@tanstack/react-query-persist-client";
import Privacy from "./Pages/Privacy";
import Terms from "./Pages/Terms";
import Feed from "./Pages/Feed";
import Likes from "./Pages/Likes";
import Account from "./Pages/Account";
import ScrollToTop from "./Components/ScrollToTop";
import { Toaster } from "react-hot-toast";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      cacheTime: 1000 * 60 * 60 * 24,
    },
  },
});

const localStoragePersister = createSyncStoragePersister({
  storage: window.localStorage,
});

persistQueryClient({
  queryClient,
  persister: localStoragePersister,
  maxAge: 1000 * 60 * 60 * 24,
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <GlobalStyles />
      <ReactQueryDevtools initialIsOpen={false} />
      <ScrollToTop />
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/privacy-policy" element={<Privacy />} />
          <Route path="/terms-of-service" element={<Terms />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/likes" element={<Likes />} />
          <Route path="/account" element={<Account />} />
        </Route>
      </Routes>
      <Toaster
        position="top-center"
        gutter={12}
        containerStyle={{ margin: "8px" }}
        toastOptions={{
          error: {
            duration: 5000,
          },
          success: {
            duration: 5000,
          },
          style: {
            fontSize: "16px",
            maxWidth: "500px",
            padding: "16px 24px",
            background: "#3f4739",
            color: "#e1f4cb",
            textAlign: "center",
            backdropFilter: "blur(6px)",
          },
        }}
      />
    </QueryClientProvider>
  );
}

export default App;
