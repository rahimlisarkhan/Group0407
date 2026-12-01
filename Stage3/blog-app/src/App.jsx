import { BrowserRouter } from 'react-router-dom';
import { Router } from './routes';
import { GlobalStoreProvider } from './shared/store/global/GlobalStore';
import { AntdProvider } from './shared/components/AntdProvider';

function App() {
  return (
    <BrowserRouter>
      <GlobalStoreProvider>
        <AntdProvider>
          <Router />
        </AntdProvider>
      </GlobalStoreProvider>
    </BrowserRouter>
  );
}

export default App;
