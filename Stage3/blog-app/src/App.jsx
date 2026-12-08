import { BrowserRouter } from 'react-router-dom';
import { Router } from './routes';
import { GlobalStoreProvider } from './shared/store/global/GlobalStore';
import { AntdProvider } from './shared/components/AntdProvider';

import { Provider } from 'react-redux';
import { store } from './shared/redux/store';

function App() {
  return (
    <BrowserRouter>
      <Provider store={store}>
        <GlobalStoreProvider>
          <AntdProvider>
            <Router />
          </AntdProvider>
        </GlobalStoreProvider>
      </Provider>
    </BrowserRouter>
  );
}

export default App;
