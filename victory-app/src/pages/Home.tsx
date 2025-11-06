import { IonButtons, IonContent, IonHeader, IonMenuButton, IonPage, IonTitle, IonToolbar, IonText, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonImg } from '@ionic/react';

const Home: React.FC = () => {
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

      <IonContent fullscreen className="ion-padding">
        <IonImg
          src="https://picsum.photos/seed/featured/1200/600"
          alt="Featured"
          style={{ borderRadius: 'var(--app-radius)', overflow: 'hidden' }}
        />
        
        <IonText>
          <h2>Welcome to Our Church</h2>
          <p>We’re glad you’re here. Explore sermons, upcoming events, and learn more about us.</p>
        </IonText>
        <IonCard>
          <IonCardHeader>
            <IonCardTitle>Latest Sermon</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            Catch up on the most recent message and be encouraged.
            <div className="ion-padding-top">
              <IonButton routerLink="/sermons" expand="block">View Sermons</IonButton>
            </div>
          </IonCardContent>
        </IonCard>

        <IonCard>
          <IonCardHeader>
            <IonCardTitle>Upcoming Events</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            See what’s happening this week and beyond.
            <div className="ion-padding-top">
              <IonButton color="secondary" routerLink="/events" expand="block">View Events</IonButton>
            </div>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Home;
