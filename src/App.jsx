import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import LoginView from "./views/LoginView.jsx";
import {Routes, Route} from "react-router-dom";
import DashboardView from "./views/DashboardView.jsx";
import ProtectedRoute from "./controllers/ProtectedRoute.jsx";
import AuthLayout from "./layouts/AuthLayout.jsx";
import DashboardLayout from "./layouts/DashboardLayout.jsx";
import ClientsView from "./views/ClientsView.jsx";
import ReportsView from "./views/ReportsView.jsx";
import ClientAddView from "./views/ClientAddView.jsx";

const darkTheme = createTheme({
    palette: {
        mode: 'dark',
    },
});


export default function App() {

    return (
        <ThemeProvider theme={darkTheme}>
            <CssBaseline/>
            <Routes>
                {/* PUBLIC */}
                <Route element={<AuthLayout />}>
                    <Route path="/login" element={<LoginView/>}/>
                </Route>

                {/* PRIVATE */}
                <Route element={
                    <ProtectedRoute>
                        <DashboardLayout/>
                    </ProtectedRoute>
                }>
                    <Route path="/" element={<DashboardView />} />
                    <Route path="/reports" element={<ReportsView />}/>
                    <Route path="/clients" element={<ClientsView />} />
                    <Route path="/clients/add" element={<ClientAddView />} />
                </Route>

            </Routes>
        </ThemeProvider>
    );
}