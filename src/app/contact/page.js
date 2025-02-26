import React, { Suspense } from "react";
import ContactPageClient from '@/components/Contact/ContactPageClient'

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ContactPageClient />
    </Suspense>
  );
}
