import { api } from "../../api/client";
import { API } from "../../api/endpoints";

export type ServiceNeedRef = { id: string | number; name: string };
export type Professional = { id: string | number; name: string; rating?: number };

export type Demande = {
  id: string | number;
  status: "Pending" | "Approved" | "Completed";
  scheduled_date?: string;
  address?: string;
  note?: string;
  serviceType?: string | { id: string | number; name: string };
  serviceNeeds?: ServiceNeedRef[];
  professional?: Professional;
  isUrgent?: boolean;
};

export async function fetchDemandes(): Promise<Demande[]> {
  const res = await api.get(API.DEMANDES.LIST);
  return res.data?.data ?? res.data ?? [];
}

export async function fetchDemandeById(id: string | number): Promise<Demande> {
  const res = await api.get(`${API.DEMANDES.LIST}/${id}`);
  return res.data?.data ?? res.data;
}

export async function createDemandeApi(payload: Record<string, any>): Promise<Demande> {
  const res = await api.post(API.DEMANDES.CREATE, payload);
  return res.data?.data ?? res.data;
}