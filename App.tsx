import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import LoginPage from './pages/LoginPage';
import AppLayout from './components/layout/AppLayout';
import ExecDashboard from './pages/executive/Dashboard';
import PayrollPage from './pages/executive/PayrollPage';
import BulkUpload from './pages/executive/BulkUpload';
import ExecPayslips from './pages/executive/PayslipsPage';
import SupportPage from './pages/executive/SupportPage';
import AdminPage from './pages/executive/AdminPage';
import SavedFilesPage from './pages/executive/SavedFilesPage';
import PayslipGeneratorPage from './pages/executive/PayslipGeneratorPage';
import ManualPayrollEntry from './pages/executive/ManualPayrollEntry';
import CompanySettingsPage from './pages/executive/CompanySettingsPage';
import ManagerDashboard from './pages/manager/Dashboard';
import ApprovalPage from './pages/manager/ApprovalPage';
import ManagerReports from './pages/manager/ReportsPage';
import ManagerPayslips from './pages/manager/PayslipsPage';
import FinanceDashboard from './pages/finance/Dashboard';
import PaymentsPage from './pages/finance/PaymentsPage';
import FinanceReports from './pages/finance/ReportsPage';

function RoleRedirect() {
  const { profile } = useAuth();
  if (!profile) return null;
  const routes: Record<string, string> = {
    payroll_executive: '/executive',
    payroll_manager: '/manager',
    finance_team: '/finance',
  };
  return <Navigate to={routes[profile.role] || '/executive'} replace />;
}

export default function App() {
  const { session, loading, profile } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-10 h-10 border-3 border-teal-500/30 border-t-teal-500 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm text-slate-500">Loading...</p>
        </div>
      </div>
    );
  }

  if (!session) return <LoginPage />;
  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-10 h-10 border-3 border-teal-500/30 border-t-teal-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<RoleRedirect />} />
      <Route element={<AppLayout />}>
        {profile.role === 'payroll_executive' && (
          <>
            <Route path="/executive" element={<ExecDashboard />} />
            <Route path="/executive/admin" element={<AdminPage />} />
            <Route path="/executive/payroll" element={<PayrollPage />} />
            <Route path="/executive/manual-payroll" element={<ManualPayrollEntry />} />
            <Route path="/executive/upload" element={<BulkUpload />} />
            <Route path="/executive/payslips" element={<ExecPayslips />} />
            <Route path="/executive/payslip-generator" element={<PayslipGeneratorPage />} />
            <Route path="/executive/saved-files" element={<SavedFilesPage />} />
            <Route path="/executive/company-settings" element={<CompanySettingsPage />} />
            <Route path="/executive/support" element={<SupportPage />} />
          </>
        )}
        {profile.role === 'payroll_manager' && (
          <>
            <Route path="/manager" element={<ManagerDashboard />} />
            <Route path="/manager/approval" element={<ApprovalPage />} />
            <Route path="/manager/reports" element={<ManagerReports />} />
            <Route path="/manager/payslips" element={<ManagerPayslips />} />
          </>
        )}
        {profile.role === 'finance_team' && (
          <>
            <Route path="/finance" element={<FinanceDashboard />} />
            <Route path="/finance/payments" element={<PaymentsPage />} />
            <Route path="/finance/reports" element={<FinanceReports />} />
          </>
        )}
      </Route>
      <Route path="*" element={<RoleRedirect />} />
    </Routes>
  );
}
