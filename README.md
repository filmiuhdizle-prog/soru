This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Bureau Plan Test Setup

In development, the Settings screen includes a plan simulation control for checking locked UI without creating subscription records. To assign a real test account to the Bureau plan in Supabase, run a reviewed SQL update with the test user's email:

```sql
UPDATE public.profiles
SET
  plan = 'bureau',
  subscription_status = 'active',
  role = 'owner',
  trial_end_at = NOW() + INTERVAL '30 days'
WHERE email = 'TEST_EMAIL';
```

If that user has no workspace, create a workspace record, add the user as `owner` in `workspace_members`, and update `profiles.workspace_id` to the created workspace identifier. Use only controlled test accounts for this operation.


## 📥 Proje İndirme Linki
Büyük dosya boyutundan dolayı proje Google Drive üzerinde tutulmaktadır:
[Projeyi İndirmek İçin Tıklayın https://drive.google.com/file/d/1L4grLQzHReCrCBla35qg2jFrtV9j93j9/view?usp=sharing
