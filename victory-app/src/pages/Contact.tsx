import { IonButtons, IonContent, IonHeader, IonItem, IonLabel, IonMenuButton, IonPage, IonTitle, IonToolbar, IonList, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonIcon } from '@ionic/react';
import { locationOutline, callOutline, mailOutline, timeOutline, personCircleOutline } from 'ionicons/icons';

const Contact: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Contact Us</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
        {/* Map */}
        <IonCard>
          <IonCardContent style={{ padding: 0 }}>
            <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%', overflow: 'hidden', borderRadius: 'var(--app-radius)' }}>
              <iframe
                title="Map"
                src="https://maps.google.com/maps?q=Victory%20Church&t=&z=14&ie=UTF8&iwloc=&output=embed"
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </IonCardContent>
        </IonCard>

        {/* Contact details */}
        <IonCard>
          <IonCardHeader>
            <IonCardTitle>Contact Details</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <IonList lines="none">
              <IonItem>
                <IonIcon aria-hidden="true" slot="start" icon={locationOutline} />
                <IonLabel>
                  <h2>Address</h2>
                  <p>Update with your church address</p>
                </IonLabel>
              </IonItem>
              <IonItem href="tel:+27XXXXXXXXX">
                <IonIcon aria-hidden="true" slot="start" icon={callOutline} />
                <IonLabel>
                  <h2>Phone</h2>
                  <p>+27 XX XXX XXXX</p>
                </IonLabel>
              </IonItem>
              <IonItem href="mailto:info@victorychurch.org.za">
                <IonIcon aria-hidden="true" slot="start" icon={mailOutline} />
                <IonLabel>
                  <h2>Email</h2>
                  <p>info@victorychurch.org.za</p>
                </IonLabel>
              </IonItem>
              <IonItem>
                <IonIcon aria-hidden="true" slot="start" icon={timeOutline} />
                <IonLabel>
                  <h2>Office Hours</h2>
                  <p>Mon–Fri, 9:00–16:00</p>
                </IonLabel>
              </IonItem>
            </IonList>
          </IonCardContent>
        </IonCard>

        {/* Key contacts */}
        <IonCard>
          <IonCardHeader>
            <IonCardTitle>Key Contacts</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <IonList lines="full">
              <IonItem href="mailto:pastor@victorychurch.org.za">
                <IonIcon aria-hidden="true" slot="start" icon={personCircleOutline} />
                <IonLabel>
                  <h2>Lead Pastor</h2>
                  <p>pastor@victorychurch.org.za • +27 XX XXX XXXX</p>
                </IonLabel>
              </IonItem>
              <IonItem href="mailto:admin@victorychurch.org.za">
                <IonIcon aria-hidden="true" slot="start" icon={personCircleOutline} />
                <IonLabel>
                  <h2>Office Admin</h2>
                  <p>admin@victorychurch.org.za • +27 XX XXX XXXX</p>
                </IonLabel>
              </IonItem>
              <IonItem href="mailto:youth@victorychurch.org.za">
                <IonIcon aria-hidden="true" slot="start" icon={personCircleOutline} />
                <IonLabel>
                  <h2>Youth Pastor</h2>
                  <p>youth@victorychurch.org.za • +27 XX XXX XXXX</p>
                </IonLabel>
              </IonItem>
            </IonList>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Contact;
