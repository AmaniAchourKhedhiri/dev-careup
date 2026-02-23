import * as yup from "yup";
import { TN_PHONE_REGEX, PASSWORD_REGEX } from "../../utils/regex";

export const loginSchema = yup.object({
  email: yup.string().required("L’email est requis").email("Format d’email invalide"),
  password: yup.string().required("Le mot de passe est requis"),
});

export const registerPatientSchema = yup.object({
  firstName: yup.string().required("Le prénom est requis"),
  lastName: yup.string().required("Le nom est requis"),
  date_of_birth: yup.string().required("La date de naissance est requise"),
  phone: yup.string().required("Le téléphone est requis").matches(TN_PHONE_REGEX, "Numéro de téléphone invalide"),
  email: yup.string().required("L’email est requis").email("Format d’email invalide"),
  password: yup
    .string()
    .required("Le mot de passe est requis")
    .matches(PASSWORD_REGEX, "Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule et un chiffre"),
  password_confirmation: yup
    .string()
    .required("Confirmer le mot de passe est requis")
    .oneOf([yup.ref("password")], "Les mots de passe ne correspondent pas"),
  governorate: yup.string().required("Le gouvernorat est requis"),
  delegation: yup.string().required("La délégation est requise"),
  gender: yup.string().oneOf(["MALE", "FEMALE"]).required("Le genre est requis"),
  acceptTerms: yup.boolean().oneOf([true], "Vous devez accepter les conditions d’utilisation"),
});

export const registerProSchema = yup.object({
  fullName: yup.string().required("Le nom complet est requis"),
  date_of_birth: yup.string().required("La date de naissance est requise"),
  phone: yup.string().required("Le téléphone est requis").matches(TN_PHONE_REGEX, "Numéro de téléphone invalide"),
  email: yup.string().required("L’email est requis").email("Format d’email invalide"),
  password: yup
    .string()
    .required("Le mot de passe est requis")
    .matches(PASSWORD_REGEX, "Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule et un chiffre"),
  password_confirmation: yup
    .string()
    .required("Confirmer le mot de passe est requis")
    .oneOf([yup.ref("password")], "Les mots de passe ne correspondent pas"),
  governorate: yup.string().required("Le gouvernorat est requis"),
  delegation: yup.string().required("La délégation est requise"),
  profession: yup.string().required("La profession est requise"),
  gender: yup.string().oneOf(["MALE", "FEMALE"]).required("Le genre est requis"),
  acceptTerms: yup.boolean().oneOf([true], "Vous devez accepter les conditions d’utilisation"),
});
