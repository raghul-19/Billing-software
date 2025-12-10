
import { all } from "redux-saga/effects";
import { watchAsyncFunctions } from "./SagaFunctions";

function * rootSaga() {
    console.log("Root Saga is running");
    yield all([
        watchAsyncFunctions()
    ])
}

export default rootSaga;