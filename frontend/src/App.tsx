import { AuthProvider } from "./context/AuthProvider";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from './components/layout/Layout'
import Top from './pages/public/Top'
import Player from './pages/public/Player'
import Result from "./pages/public/Result";
import Login from "./pages/public/Login";
import Stats from "./pages/public/Stats";
import PlayerDetail from "./pages/public/PlayerDetail";
import ResultDetail from "./pages/public/ResultDetail";
import PlayerRegister from "./pages/admin/PlayerRegister";
import StatsDetail from "./pages/public/StatsDetail";
import Schedule from "./pages/public/Schedule";
import DashBoard from "./pages/admin/DashBoard";
import ResultRegister from "./pages/admin/ResultRegister";
import ScheduleEdit from "./pages/admin/ScheduleEdit";
import StatsRegister from "./pages/admin/StatsRegister";
import RequireAdmin from "./components/auth/RequireAdmin";


function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<Layout />}>
            <Route path="/" element={<Top />} />
            <Route path="/players" element={<Player />} />
            <Route path="/players/:id" element={<PlayerDetail />} />
            <Route path="/results" element={<Result />} />
            <Route path="/results/:id" element={<ResultDetail />} />
            <Route path="/stats" element={<Stats />} />
            <Route path="/stats/detail" element={<StatsDetail />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route element={<RequireAdmin />}>
              <Route path="/admin" element={<DashBoard />}/>
              <Route path="/admin/players-register" element={<PlayerRegister />}/>
              <Route path="/admin/results-register" element={<ResultRegister />}/>
              <Route path="/admin/schedule" element={<ScheduleEdit />}/>
              <Route path="/admin/stats-register" element={<StatsRegister />}/>
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
