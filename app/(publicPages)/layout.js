import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata = {
    title: "pixels By Mahee",
    description: "pixels is a React and next.js Website for building modern, fast, and secure saas applications.",
};

export default function Layout({ children }) {
    return (
        <>
            <Navbar />
            {children}
            <Footer />
        </>
    );
}