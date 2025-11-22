import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from 'react-redux';
import { store } from './store/store';
import PulsePage from './pages/PulsePage';
import { Toaster } from "./components/ui/toaster";

function App() {
  return (
    <Provider store={store}>
      <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<PulsePage />} />
          </Routes>
        </BrowserRouter>
        <Toaster />
      </div>
    </Provider>
  );
}

export default App;
