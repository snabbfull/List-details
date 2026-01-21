// src/store/actions.ts
import { createAction } from "@reduxjs/toolkit";

// Интерфейсы
export interface Service {
  id: string;
  name: string;
  price: number;
}

export interface ServiceDetails extends Service {
  content: string;
}

// Экшены для списка услуг
export const servicesListRequested = createAction("services/listRequested");
export const servicesListSucceeded = createAction<Service[]>(
  "services/listSucceeded",
);
export const servicesListFailed = createAction<string>("services/listFailed");

// Экшены для деталей услуги
export const serviceDetailsRequested = createAction<string>(
  "services/detailsRequested",
); // payload = id
export const serviceDetailsSucceeded = createAction<ServiceDetails>(
  "services/detailsSucceeded",
);
export const serviceDetailsFailed = createAction<string>(
  "services/detailsFailed",
);
