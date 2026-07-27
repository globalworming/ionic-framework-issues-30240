import {
  IonButtons,
  IonContent,
  IonHeader,
  IonMenuButton,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react'

function HomePage() {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Home</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <p>
          Resize the window (or open devtools device toolbar) to a mobile
          width so the split-pane collapses and the menu button above
          appears, then click it to open the side menu. Check the browser
          console for the "Blocked aria-hidden on an element because its
          descendant retained focus" warning.
        </p>
      </IonContent>
    </IonPage>
  )
}

export default HomePage
