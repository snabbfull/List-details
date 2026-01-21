// src/store/reducer.ts
import { createReducer } from "@reduxjs/toolkit";
import {
  servicesListRequested,
  servicesListSucceeded,
  servicesListFailed,
  serviceDetailsRequested,
  serviceDetailsSucceeded,
  serviceDetailsFailed,
} from "./actions";
import type { Service, ServiceDetails } from "./actions";

interface ServicesState {
  list: {
    data: Service[];
    loading: boolean;
    error: string | null;
  };
  details: {
    data: ServiceDetails | null;
    loading: boolean;
    error: string | null;
  };
}

const initialState: ServicesState = {
  list: {
    data: [],
    loading: false,
    error: null,
  },
  details: {
    data: null,
    loading: false,
    error: null,
  },
};

export const servicesReducer = createReducer(initialState, (builder) => {
  builder
    // --- Список услуг ---
    .addCase(servicesListRequested, (state) => {
      state.list.loading = true;
      state.list.error = null;
      state.list.data = [];
    })
    .addCase(servicesListSucceeded, (state, action) => {
      state.list.loading = false;
      state.list.data = action.payload;
      state.list.error = null;
    })
    .addCase(servicesListFailed, (state, action) => {
      state.list.loading = false;
      state.list.data = [];
      state.list.error = action.payload;
    })
    // --- Детали услуги ---
    .addCase(serviceDetailsRequested, (state) => {
      state.details.loading = true;
      state.details.error = null;
      state.details.data = null;
    })
    .addCase(serviceDetailsSucceeded, (state, action) => {
      state.details.loading = false;
      state.details.data = action.payload;
      state.details.error = null;
    })
    .addCase(serviceDetailsFailed, (state, action) => {
      state.details.loading = false;
      state.details.data = null;
      state.details.error = action.payload;
    });
});
