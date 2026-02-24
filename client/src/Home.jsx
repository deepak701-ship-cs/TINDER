import PageLayout from "./children/modules/layout/PageLayout";
import SwipeProfiles from "./children/modules/functional/Swipe/SwipeProfiles";
import ActionButton from "./children/modules/functional/Swipe/ActionButtons";

export default function Home() {
  
  return (
    // Delete the line below and import PageLayout and SwipeProfiles components to build the home page
    <PageLayout>
      <SwipeProfiles 
      ActionButtons = {ActionButton} 
    />
    </PageLayout>
  )
}