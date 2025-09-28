import { all } from 'redux-saga/effects';
import watchWardrobeSaga from './items/wardrobe_saga';

export default function* rootSaga() {
  yield all([watchWardrobeSaga()]);
}
