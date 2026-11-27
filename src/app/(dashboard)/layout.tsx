// import React from 'react';

// const DashboardLayout = ({children}: {children: React.ReactNode}) => {
//     return (
//         <div>
//             DashboardLayout
//             {children}
//         </div>
//     );
// };

// export default DashboardLayout;

import React from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import DashboardSidebar from "@/components/dashboard/shared/DashboardSidebar";


const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <SidebarProvider>
      <DashboardSidebar />

      <main className="min-w-0 flex-1 bg-gray-50">
        {children}
      </main>
    </SidebarProvider>
  );
};

export default DashboardLayout;