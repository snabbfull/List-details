import { call, put, takeLatest } from "redux-saga/effects";
import {
  servicesListRequested,
  servicesListSucceeded,
  servicesListFailed,
  serviceDetailsRequested,
  serviceDetailsSucceeded,
  serviceDetailsFailed,
} from "./actions";
import { fetchServicesList, fetchServiceDetails } from "../api/servicesApi";

function* fetchServicesListSaga() {
  try {
    const data = yield call(fetchServicesList);
    yield put(servicesListSucceeded(data));
  } catch (error: any) {
    yield put(servicesListFailed(error.message));
  }
}

function* fetchServiceDetailsSaga(
  action: ReturnType<typeof serviceDetailsRequested>,
) {
  try {
    const data = yield call(fetchServiceDetails, action.payload);
    yield put(serviceDetailsSucceeded(data));
  } catch (error: any) {
    yield put(serviceDetailsFailed(error.message));
  }
}

export function* servicesWatcher() {
  yield takeLatest(servicesListRequested.type, fetchServicesListSaga);
  yield takeLatest(serviceDetailsRequested.type, fetchServiceDetailsSaga);
}
