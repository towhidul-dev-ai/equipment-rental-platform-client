import type { ReactNode } from "react";

const AuthLayout = ({ children }: { children: ReactNode }) => {
  return (
    <>
      {/* <h2>Authentication related page</h2> */}
      {children}
    </>
  );
};

export default AuthLayout;