import { call, put, takeLatest } from 'redux-saga/effects';
import axios, { AxiosResponse } from 'axios';
import {
  fetchSKUsRequest,
  fetchSKUsSuccess,
  fetchSKUsFailure,
} from './wardrobe_slice';
import { SKUItem } from './response/wardrobe_response';
import { BASE_URL } from '../../data/api/api';

function fetchSKUsApi() {
  return axios.get<{ MappedSkuList: SKUItem[] }>(
    `${BASE_URL}/GetMappedSKUDetails`,
    {
      headers: { authID: '3c643a25e11144ad' },
    },
  );
}

function* fetchSKUsSaga() {
  try {
    const response: AxiosResponse<string> = yield call(fetchSKUsApi);
    // Parse stringified JSON
    const data = JSON.parse(response.data);
    const skuList: SKUItem[] = data.MappedSkuList;

    yield put(fetchSKUsSuccess(skuList));
  } catch (error: any) {
    yield put(fetchSKUsFailure(error.message));
  }
}

export default function* watchWardrobeSaga() {
  yield takeLatest(fetchSKUsRequest.type, fetchSKUsSaga);
}
