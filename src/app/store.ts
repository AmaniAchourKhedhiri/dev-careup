import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice";
import servicesReducer from "../features/services/servicesSlice";
import demandesReducer from "../features/demandes/demandesSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    services: servicesReducer,
    demandes: demandesReducer,
  },
  middleware: (gDM) =>
    gDM({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;