import Subscribtion from "../components/Subscribtion";
import Footer from "../components/Footer";
import NewCollections from "../components/NewCollections";
import Offers from "../components/Offers";
import Popular from "../components/Popular";
import WebsiteInterface from "../components/WebsiteInterface";

export default function Shop() {
  return (
    <div>
      <WebsiteInterface />
      <Popular />
      <Offers />
      <NewCollections />
      <Subscribtion />
      <Footer />
    </div>
  );
}
