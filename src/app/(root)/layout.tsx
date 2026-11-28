import Navbar from "@/components/shared/Navbar";

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Navbar />
      {/* <h2>Root related page</h2> */}
      {children}
    </>
  );
};

export default RootLayout;