import { Outlet } from 'react-router-dom';
import { Header } from '../../components/common/Header';

export function AdminLayout({ onLogout }) {
  return (
    <div className="min-h-screen bg-background">
      <Header onLogout={onLogout} />

      <div className="flex">
        {/* MAIN CONTENT (Outlet) */}
        <main className="flex-1 p-4 md:p-8 min-h-[calc(100vh-4rem)]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
