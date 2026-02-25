import axios, { AxiosError } from "axios";

export type ApiError = {
  status?: number;
  message: string;
  details?: any;
};

export function mapApiError(err: unknown): ApiError {
  if (axios.isAxiosError(err)) {
    const axErr = err as AxiosError<any>;
    const status = axErr.response?.status;

    const serverMsg =
      axErr.response?.data?.message ||
      axErr.response?.data?.error ||
      axErr.response?.data?.errors ||
      null;

    if (!axErr.response) {
      return { message: "Aucune réponse du serveur. Vérifiez votre connexion internet." };
    }

    if (status === 401) return { status, message: "Session expirée. Veuillez vous reconnecter." };
    if (status === 403) return { status, message: "Vous n’avez pas les permissions nécessaires." };
    if (status === 404) return { status, message: "Ressource introuvable." };

    if (status && status >= 500) {
      return { status, message: "Erreur serveur. Veuillez réessayer plus tard." };
    }

    return {
      status,
      message: typeof serverMsg === "string" ? serverMsg : "Requête invalide. Veuillez vérifier vos données.",
      details: serverMsg,
    };
  }

  return { message: "Erreur inconnue. Veuillez réessayer." };
}
