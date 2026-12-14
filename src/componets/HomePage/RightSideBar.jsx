"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

const providers = [
  {
    name: "Google",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 48 48" className="h-5 w-5">
        <path fill="#FFC107" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z" />
        <path fill="#4CAF50" d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z" />
        <path fill="#1976D2" d="M12.6 27.7a12 12 0 0 1 0-7.4V15H5.8a20 20 0 0 0 0 18l6.8-5.3Z" />
        <path fill="#F44336" d="M24 12c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6 29.5 4 24 4A20 20 0 0 0 5.8 15l6.8 5.3C14.2 15.6 18.7 12 24 12Z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.3.8-.6v-2.1c-3.1.7-3.8-1.3-3.8-1.3-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1.8 2.3 3.7 1.7.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.2-5.1-5.5 0-1.2.4-2.1 1.1-2.9-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3 1.1a10.3 10.3 0 0 1 5.5 0c2.1-1.4 3-1.1 3-1.1.6 1.5.2 2.6.1 2.9.7.8 1.1 1.7 1.1 2.9 0 4.3-2.6 5.2-5.1 5.5.4.3.8 1 .8 2v3c0 .3.2.7.8.6A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    ),
  },
];

const RightSideBar = () => {
  const [loadingProvider, setLoadingProvider] = useState("");
  const [loginError, setLoginError] = useState("");

  const handleSocialLogin = async (providerName) => {
    const provider = providerName.toLowerCase();
    setLoginError("");
    setLoadingProvider(provider);

    try {
      const { error } = await authClient.signIn.social({
        provider,
        callbackURL: "/",
      });

      if (error) {
        setLoginError(error.message || `${providerName} login failed. Please try again.`);
        setLoadingProvider("");
      }
    } catch {
      setLoginError("Could not connect to the server. Please try again.");
      setLoadingProvider("");
    }
  };

  return (
    <aside
      aria-label="Login options"
      className="space-y-3"
    >
      {providers.map((provider) => {
        const providerId = provider.name.toLowerCase();
        return (
          <button
            key={provider.name}
            type="button"
            onClick={() => handleSocialLogin(provider.name)}
            disabled={Boolean(loadingProvider)}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-blue-200 hover:bg-blue-50/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            {provider.icon}
            <span>{loadingProvider === providerId ? `Connecting to ${provider.name}...` : `Login with ${provider.name}`}</span>
          </button>
        );
      })}
      {loginError && <p className="text-sm text-red-600" role="alert">{loginError}</p>}
    </aside>
  );
};

export default RightSideBar;
