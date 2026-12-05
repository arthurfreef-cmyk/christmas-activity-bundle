import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { saveChoices } from '@/lib/consent';

export function AdvertisingOptOut() {
  const [blocked, setBlocked] = useState(false);
  return <><Button variant="secondary" onClick={() => {
    saveChoices({ advertising: 'denied' });
    window.fbq?.('consent', 'revoke');
    setBlocked(true);
  }}>Stop Meta measurement</Button>{blocked && <p role="status">Meta measurement is now blocked in this browser.</p>}</>;
}