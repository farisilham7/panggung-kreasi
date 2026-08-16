import { useEffect, useState } from "react";

import {
  healthCheck,
} from "../../../api";

export default function useHealthCheck() {

  const [loading, setLoading] =
    useState(true);

  const [connected, setConnected] =
    useState(false);

  const [message, setMessage] =
    useState("");

  useEffect(() => {

    const load = async () => {

      try {

        const result =
          await healthCheck();

        setConnected(
          result.success
        );

        setMessage(
          result.message
        );

      } catch {

        setConnected(false);

        setMessage(
          "Backend Offline"
        );

      } finally {

        setLoading(false);

      }

    };

    load();

  }, []);

  return {

    loading,

    connected,

    message,

  };

}