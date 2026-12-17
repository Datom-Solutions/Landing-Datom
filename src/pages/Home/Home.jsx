import { NewHero } from "../../components/sections/NewHero";
import { Positioning } from "../../components/sections/Positioning";
import { Capabilities } from "../../components/sections/Capabilities";
import { Solutions } from "../../components/sections/Solutions";
import { Process } from "../../components/sections/Process";
import { Work } from "../../components/sections/Work";
import { Engagement } from "../../components/sections/Engagement";
import { Contact } from "../../components/sections/Contact";
import { usePageMeta } from "../../hooks/usePageMeta";

export function Home({ contactName, onContactNameChange }) {
  usePageMeta({
    title: "Datom — Technology Partner for Custom Software & Digital Systems",
    description:
      "Datom engineers custom software, web platforms, AI automation and business systems. Start with a UI design preview before you commit.",
  });

  return (
    <>
      <NewHero />
      <Positioning />
      <Capabilities />
      <Solutions />
      <Process />
      <Work />
      <Engagement />
      <Contact
        contactName={contactName}
        onContactNameChange={onContactNameChange}
      />
    </>
  );
}

export default Home;
