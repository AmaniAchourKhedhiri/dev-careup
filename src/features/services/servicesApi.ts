import { api } from "../../api/client";
import { API } from "../../api/endpoints";

export type ServiceNeed = { id: string | number; name: string; description?: string; icon?: string };
export type FormFieldOption = { id: string | number; value: string; label: string };
export type FormFieldCondition = { field: string; value: string | string[] };
export type DisabledOption = { optionId: string | number; serviceType: string };

export type FormField = {
  name: string;
  label: string;
  type: "text" | "textarea" | "date" | "time" | "radio" | "gender" | "multiselect" | "switch";
  required?: boolean;
  sublabel?: string;
  options?: FormFieldOption[];
  dependsOn?: FormFieldCondition[];
  disabledOptions?: DisabledOption[];
};

export type ServiceType = {
  id: string | number;
  name: string;
  description?: string;
  type?: string;
  icon?: string;
  formFields?: FormField[];
  serviceNeeds?: ServiceNeed[];
};

export async function getServiceTypes(): Promise<ServiceType[]> {
  const res = await api.get(API.SERVICES.TYPES);
  return res.data?.data ?? res.data ?? [];
}

export async function getServiceTypeDetail(id: string | number): Promise<ServiceType> {
  const res = await api.get(API.SERVICES.TYPE_DETAIL(id));
  return res.data?.data ?? res.data;
}