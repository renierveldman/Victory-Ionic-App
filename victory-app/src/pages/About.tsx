import { IonButtons, IonContent, IonHeader, IonMenuButton, IonPage, IonTitle, IonToolbar, IonText } from '@ionic/react';

const About: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>About Us</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
        <IonText>
          <h2>Who We Are</h2>
          <p>
            We are a community centered on Jesus, gathering to worship, grow, and serve.
            Our mission is to love God, love people, and make disciples.
          </p>
          <h3>Our Beliefs</h3>
          <p>
            We hold to historic Christian faith expressed through Scripture and the Apostles’ teaching.
          </p>
        </IonText>
      </IonContent>
    </IonPage>
  );
};

export default About;

