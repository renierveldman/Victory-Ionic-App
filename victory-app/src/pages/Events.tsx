import { IonButtons, IonContent, IonHeader, IonMenuButton, IonPage, IonTitle, IonToolbar, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonImg, IonText, IonSpinner } from '@ionic/react';
import { useEffect, useState } from 'react';
import { getEvents, mediaUrl, type WpPost } from '../services/wp';

const Events: React.FC = () => {
  const [items, setItems] = useState<WpPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    getEvents()
      .then((data) => {
        if (!isMounted) return;
        setItems(data);
        setError(null);
      })
      .catch((e) => {
        if (!isMounted) return;
        setError(e.message || 'Failed to load events');
      })
      .finally(() => isMounted && setLoading(false));
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Events</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
        {loading && (
          <IonText>
            <p><IonSpinner /> Loading events…</p>
          </IonText>
        )}
        {error && !loading && (
          <IonText color="danger">
            <p>{error}</p>
          </IonText>
        )}
        {!loading && !error && items.map((e, idx) => {
          const img = mediaUrl(e) || 'https://picsum.photos/seed/event-placeholder/800/400';
          const title = e.title?.rendered || 'Untitled Event';
          const tag = (e.acf && (e.acf.category || e.acf.tag || e.acf.type)) || '';
          const dateStr = (e.acf && (e.acf.starts_at || e.acf.start || e.acf.date || e.acf.event_date)) || e.date;
          const date = dateStr ? new Date(dateStr).toLocaleString() : '';
          return (
            <IonCard key={e.id ?? idx} routerLink="#">
              <IonImg src={img} alt={title} />
              <IonCardHeader>
                <IonCardTitle dangerouslySetInnerHTML={{ __html: title }} />
                <IonCardSubtitle>
                  {date}{tag ? ` • ${tag}` : ''}
                </IonCardSubtitle>
              </IonCardHeader>
              <IonCardContent>
                Tap to see details and share with friends.
              </IonCardContent>
            </IonCard>
          );
        })}
      </IonContent>
    </IonPage>
  );
};

export default Events;
