// src/api/servicesApi.ts

export interface Service {
  id: string;
  name: string;
  price: number;
}

export interface ServiceDetails extends Service {
  content: string;
}

// Получение списка услуг
export const fetchServicesList = async (): Promise<Service[]> => {
  const response = await fetch("http://localhost:7070/api/services");
  if (!response.ok) {
    throw new Error("Ошибка при загрузке списка услуг");
  }
  const data: Service[] = await response.json();
  return data;
};

// Получение деталей услуги по ID
export const fetchServiceDetails = async (
  id: string,
): Promise<ServiceDetails> => {
  const response = await fetch(`http://localhost:7070/api/services/${id}`);
  if (!response.ok) {
    throw new Error("Ошибка при загрузке деталей услуги");
  }
  const data: ServiceDetails = await response.json();
  return data;
};
