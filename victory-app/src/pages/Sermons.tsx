import { IonButtons, IonContent, IonHeader, IonMenuButton, IonPage, IonTitle, IonToolbar, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonCardSubtitle, IonImg, IonText, IonSpinner } from '@ionic/react';
import { useEffect, useState } from 'react';
import { getSermons, mediaUrl, type WpPost } from '../services/wp';

const Sermons: React.FC = () => {
  const [items, setItems] = useState<WpPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    getSermons()
      .then((data) => {
        if (!isMounted) return;
        setItems(data);
        setError(null);
      })
      .catch((e) => {
        if (!isMounted) return;
        setError(e.message || 'Failed to load sermons');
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
          <IonTitle>Latest Sermons</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        {loading && (
          <IonText>
            <p><IonSpinner /> Loading sermons…</p>
          </IonText>
        )}
        {error && !loading && (
          <IonText color="danger">
            <p>{error}</p>
          </IonText>
        )}
        {!loading && !error && items.map((s, idx) => {
          const img = mediaUrl(s) || 'https://picsum.photos/seed/sermon-placeholder/800/400';
          const title = s.title?.rendered || 'Untitled Sermon';
          const speaker = (s.acf && (s.acf.speaker || s.acf.preacher || s.acf.speaker_name)) || '';
          const dateStr = (s.acf && (s.acf.date || s.acf.sermon_date)) || s.date;
          const date = dateStr ? new Date(dateStr).toLocaleDateString() : '';
          return (
            <IonCard key={s.id ?? idx} routerLink="#">
              <IonImg src={img} alt={title} />
              <IonCardHeader>
                <IonCardTitle dangerouslySetInnerHTML={{ __html: title }} />
                <IonCardSubtitle>
                  {speaker ? `${speaker} • ${date}` : date}
                </IonCardSubtitle>
              </IonCardHeader>
              <IonCardContent>
                Tap to view details or play the message.
              </IonCardContent>
            </IonCard>
          );
        })}
      </IonContent>
    </IonPage>
  );
};

export default Sermons;
