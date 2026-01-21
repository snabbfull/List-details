import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../store";
import { servicesListRequested } from "../store/actions";
import { Spinner } from "../components/Spinner";
import { ErrorView } from "../components/ErrorView";
import { Link } from "react-router-dom";

export const ServicesListPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { data, loading, error } = useSelector(
    (state: RootState) => state.services.list,
  );

  useEffect(() => {
    dispatch(servicesListRequested());
  }, [dispatch]);

  if (loading) return <Spinner />;
  if (error)
    return (
      <ErrorView
        message={error}
        onRetry={() => dispatch(servicesListRequested())}
      />
    );

  return (
    <div className="services-list">
      {data.map((service) => (
        <div key={service.id} className="service-card">
          <Link
            to={`/${service.id}/details`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <h3>{service.name}</h3>
          </Link>
          <p>Цена: {service.price} ₽</p>
        </div>
      ))}
    </div>
  );
};
