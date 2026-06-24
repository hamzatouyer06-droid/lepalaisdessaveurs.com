# Déploiement sur Vercel

Instructions rapides :

1) Sur Vercel, importer le repo hamzatouyer06-droid/lepalaisdessaveurs.com
2) Branch à déployer : feature/mvp-nextjs-supabase
3) Variables d'environnement à ajouter dans Vercel (Settings > Environment Variables):
   - NEXT_PUBLIC_SUPABASE_URL (si vous utilisez Supabase)
   - SUPABASE_SERVICE_ROLE_KEY (ne pas exposer en frontend)
   - NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
   - STRIPE_SECRET_KEY
   - NEXT_PUBLIC_URL = https://your-deployment-url.vercel.app
4) Lancer la déploy. Vercel fournira l'URL publique.

Notes :
- Le code livré ici est un MVP fonctionnel en front + API routes en memory. Pour production, branchez Supabase/Postgres et implémentez la persistance et la vérification webhook Stripe.
