import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home/Home';
import { HargreavesLansdown } from './pages/Home/HargreavesLansdown/HargreavesLansdown';

export function Router() {
  return <BrowserRouter>
    <Routes>
      <Route path="/" element={<HargreavesLansdown />}/>
      <Route path="/example" element={<Home />}/>
    </Routes>
  </BrowserRouter>
}
