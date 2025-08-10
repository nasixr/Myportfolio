import { useState, useEffect } from "react";
import NavBar from "./Components/NavBar";
import NavMenu from "./Components/NavMenu";
import Expertise from "./Containers/Expertise";
import Home from "./Containers/Home";
import Portfolio from "./Containers/Portfolio";
import Footer from "./Containers/Footer";
import Contact from "./Containers/Contact";
import AOS from "aos";
import "aos/dist/aos.css";
import Award from "./Containers/Award";
import { Helmet } from "react-helmet";

export default function App() {
  const [navMenuVisibility, setNavMenuVisibility] = useState(false); // Correct state declaration

  useEffect(() => {
    AOS.init();
    AOS.refresh();
  }, []);
  return (
    <div className={"min-h-screen bg-[#161513] font-Poppins"}>

<Helmet>
  {/* العنوان التسويقي */}
  <title>Nasixr – Award-Winning UI/UX Designer & Digital Strategist</title>

  {/* وصف جذاب يتكلم عن الشخص أكثر من الموقع */}
  <meta
    name="description"
    content="Meet Nasixr – a multi-award-winning UI/UX designer from Saudi Arabia, known for crafting intuitive interfaces and leading creative digital strategies for brands that want to stand out."
  />

  {/* كلمات مفتاحية موجهة لمحركات البحث والشركات */}
  <meta
    name="keywords"
    content="Nasixr, UI UX Designer, Saudi Designer, UX Expert, Branding, Web Design, Digital Product Designer, Design Awards, Freelance Designer, UX Portfolio, Full-Stack Creative, Creative Direction"
  />
  <meta name="author" content="Nasixr" />

  {/* Open Graph - لمشاركة قوية على فيسبوك ولينكدإن */}
  <meta property="og:title" content="Nasixr – UI/UX Designer & Creative Strategist" />
  <meta
    property="og:description"
    content="Explore the portfolio and achievements of Nasixr, an award-winning UI/UX designer crafting user-first digital experiences and brand identities."
  />
  <meta property="og:image" content="/bitmoji.png" />
  <meta property="og:url" content="https://yourdomain.com" />
  <meta property="og:type" content="profile" />

  {/* Twitter Card - لمظهر أنيق عند المشاركة */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Nasixr – UI/UX Designer & Creative Strategist" />
  <meta name="twitter:description" content="Award-winning Saudi designer building intuitive and secure digital experiences. Let's create something amazing together." />
  <meta name="twitter:image" content="/bitmoji.png" />

  {/* روابط إضافية للتعريف بشخصه */}
  <meta property="profile:first_name" content="Nasser" />
  <meta property="profile:last_name" content="Nasixr" />
  <meta property="profile:username" content="nasixr" />
  <meta property="profile:gender" content="male" />

  {/* Favicon */}
  <link rel="icon" href="/bitmoji.png" type="image/png" />

  {/* Canonical */}
  <link rel="canonical" href="https://yourdomain.com" />
</Helmet>

      <NavBar
        visibility={navMenuVisibility}
        setVisibility={setNavMenuVisibility}
      />
      <NavMenu
        visibility={navMenuVisibility}
        setNavMenuVisibility={setNavMenuVisibility}
      />
      <Home />
      <Portfolio />
      <Expertise />
      <Award/>
      <Contact />
      <Footer />
    </div>
  );
}
