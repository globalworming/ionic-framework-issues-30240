import { IonContent, IonItem, IonLabel, IonList, IonMenu } from '@ionic/react'

function Menu() {
  return (
    <IonMenu contentId="main" type="overlay">
      <IonContent>
        <IonList>
          <IonItem>
            <IonLabel>Menu item 1</IonLabel>
          </IonItem>
          <IonItem>
            <IonLabel>Menu item 2</IonLabel>
          </IonItem>
        </IonList>
      </IonContent>
    </IonMenu>
  )
}

export default Menu
