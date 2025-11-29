import { PageTitle } from "../../components/PageTitle";
import { TotalSection } from "../../components/TotalSection";

export const Home = () => {
  const title = "Your trusted party in the world of modern veterinary";
  return (
    <TotalSection>
      <PageTitle title={title} />
    </TotalSection>
  );
};
