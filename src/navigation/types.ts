export type AuthStackParamList = {
  Splash:   undefined;
  Welcome:  undefined;
  Login:    undefined;
  Register: undefined;
  About:    undefined;
  Contact:  undefined;
  Cgu:      undefined;
};

export type MainTabsParamList = {
  HomeTab:        undefined;
  DemandesTab:    undefined;
  ServicesTab:    undefined;
  DiscussionsTab: undefined;
  ProfileTab:     undefined;
};

export type DemandesStackParamList = {
  MyDemandes:    undefined;
  DemandeDetail: { id: string | number };
};

export type ServicesStackParamList = {
  ServiceTypes: undefined;
  ServiceForm:  { serviceId: string | number };
};

export type DiscussionsStackParamList = {
  Discussions:  undefined;
  Conversation: { id: string | number; name: string };
};

export type ProfileStackParamList = {
  Profile: undefined;
};