import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/home/Footer";


const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Navbar />
      {/* <h2>Root related page</h2> */}
      
      {children}

      <Footer></Footer>
    </>
  );
};

export default RootLayout;