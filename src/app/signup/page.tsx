import React from 'react';
import { getStoreConfig } from '@/lib/data-engine';
import AuthPageClient from '@/components/store/AuthPageClient';

export const dynamic = 'force-dynamic';

export default async function SignupPage() {
  const config = await getStoreConfig();
  return (
    <AuthPageClient
      mode="signup"
      brandName={config.brand.name}
      brandSlogan={config.brand.slogan}
      logoUrl={config.brand.logoUrl}
      primaryColor={config.brand.primaryColor || '#b45309'}
    />
  );
}
