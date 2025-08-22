import Navbar from "../component/Navbar";
import Footer from "../component/Footer"
export default function UserDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section style={{background: "linear-gradient(135deg, #000000 0%, #ff007f 100%)"}}>
      <Navbar/>
      {children}
      <Footer/>
    </section>
  );
}
