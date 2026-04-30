import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function Layout() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-x-hidden">
        <div className="max-w-[1200px] mx-auto px-6 py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
