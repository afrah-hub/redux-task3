import { createStore, combineReducers, applyMiddleware } from 'redux';
import { composeWithDevTools } from '@redux-devtools/extension';
import logger from 'redux-logger';

const initialCounter = { count: 0 };
function counterReducer(state = initialCounter, action) {
  switch (action.type) {
    case 'INCREMENT': return { ...state, count: state.count + 1 };
    case 'DECREMENT': return { ...state, count: state.count - 1 };
    default: return state;
  }
}

const rootReducer = combineReducers({ counter: counterReducer });
const store = createStore(rootReducer, composeWithDevTools(applyMiddleware(logger)));

const app = document.getElementById('app');
app.innerHTML = `
  <h1>Redux Counter</h1>
  <p>Final count: <strong id="count">0</strong></p>
  <div style="margin-top:12px;">
    <button id="inc">Increment</button>
    <button id="dec">Decrement</button>
  </div>
`;

document.getElementById('inc').addEventListener('click', () => {
  store.dispatch({ type: 'INCREMENT' });
});
document.getElementById('dec').addEventListener('click', () => {
  store.dispatch({ type: 'DECREMENT' });
});

function render() {
  const countEl = document.getElementById('count');
  const count = store.getState().counter.count;
  countEl.textContent = count;
  console.log('State changed:', store.getState());
}

store.subscribe(render);
render();


