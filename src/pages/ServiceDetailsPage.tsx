import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../store";
import { serviceDetailsRequested } from "../store/actions";
import { useParams } from "react-router-dom";
import { Spinner } from "../components/Spinner";
import { ErrorView } from "../components/ErrorView";

export const ServiceDetailsPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { id } = useParams<{ id: string }>();
  const { data, loading, error } = useSelector(
    (state: RootState) => state.services.details,
  );

  useEffect(() => {
    dispatch(serviceDetailsRequested(id!));
  }, [dispatch, id]);

  if (loading) return <Spinner />;
  if (error)
    return (
      <ErrorView
        message={error}
        onRetry={() => dispatch(serviceDetailsRequested(id!))}
      />
    );

  return (
    <div className="service-details">
      <h2>{data?.name}</h2>
      <p>Цена: {data?.price} ₽</p>
      <p>Описание: {data?.content}</p>
    </div>
  );
};
