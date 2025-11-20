# Best Database IDs

This is a simple repository demonstrating how to setup custom database IDs that are:

- **Collision Resistant**: Uses UUIDv7 under the hood.
- **Sortable & Performant**: UUIDv7 is time-ordered, making it friendly for database indexing.
- **Safe to Expose**: Encrypted with AES-256-ECB using a prefix-derived key, so internal UUIDs aren't leaked.
- **Pretty / Stripe-Like**: Encoded in Base58 with a readable prefix (e.g., `user_3YQ...`).

## How it works

This project uses [Drizzle ORM](https://orm.drizzle.team/) to implement a custom type for these IDs.

### The Schema

Check out [`database/schema.ts`](./database/schema.ts). It demonstrates how to use the `resourceId` custom type to define a primary key.

### The Implementation

The core logic resides in [`database/resource-id.ts`](./database/resource-id.ts).

At a high level, it:
1. Generates a **UUIDv7**.
2. Encrypts it using **AES-256-ECB** with a key derived from the ID prefix and a secret environment variable.
3. Encodes the result in **Base58** and prepends the prefix.

This ensures that your IDs are secure, opaque to users, but efficient for your database.

## Watch the Video

This repository was created for my YouTube video explaining this design.

[**Watch the video here**](https://youtu.be/wkwcOCCh6Ic)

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
