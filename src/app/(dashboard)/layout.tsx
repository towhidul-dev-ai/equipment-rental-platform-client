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

// import React from "react";
// import { SidebarProvider } from "@/components/ui/sidebar";
// import DashboardSidebar from "@/components/dashboard/shared/DashboardSidebar";


// const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
//   return (
//     <SidebarProvider>
//       <DashboardSidebar />

//       <main className="min-w-0 flex-1 bg-gray-50">
//         {children}
//       </main>
//     </SidebarProvider>
//   );
// };

// export default DashboardLayout;



import React, { Suspense } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import DashboardSidebar from "@/components/dashboard/shared/DashboardSidebar";

const DashboardLayout = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <SidebarProvider>
      <Suspense
        fallback={
          <aside className="hidden w-64 shrink-0 animate-pulse bg-white md:block">
            <div className="p-6">
              <div className="h-8 rounded-lg bg-gray-100" />
              <div className="mt-8 space-y-4">
                <div className="h-10 rounded-lg bg-gray-100" />
                <div className="h-10 rounded-lg bg-gray-100" />
                <div className="h-10 rounded-lg bg-gray-100" />
              </div>
            </div>
          </aside>
        }
      >
        <DashboardSidebar />
      </Suspense>

      <main className="min-w-0 flex-1 bg-gray-50">
        {children}
      </main>
    </SidebarProvider>
  );
};

export default DashboardLayout;
