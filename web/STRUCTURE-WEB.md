# Project Structure

```
web/
├── public
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
├── src
│   ├── app
│   │   ├── (auth)
│   │   │   ├── forgot-password
│   │   │   │   └── page.tsx
│   │   │   ├── login
│   │   │   │   └── page.tsx
│   │   │   ├── register
│   │   │   │   └── page.tsx
│   │   │   ├── reset-password
│   │   │   │   └── page.tsx
│   │   │   ├── verify-email
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── features
│   │   ├── audit
│   │   │   ├── api
│   │   │   ├── components
│   │   │   ├── hooks
│   │   │   ├── types
│   │   │   └── views
│   │   ├── auth
│   │   │   ├── api
│   │   │   │   ├── actions.ts
│   │   │   │   └── verify.ts
│   │   │   ├── components
│   │   │   │   ├── AuthFallback.tsx
│   │   │   │   ├── AuthFooterLink.tsx
│   │   │   │   ├── AuthHeading.tsx
│   │   │   │   ├── AuthShell.tsx
│   │   │   │   ├── ForgotPasswordForm.tsx
│   │   │   │   ├── GoogleButton.tsx
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   ├── RegisterForm.tsx
│   │   │   │   └── ResetPasswordForm.tsx
│   │   │   ├── hooks
│   │   │   ├── lib
│   │   │   │   ├── cookies.ts
│   │   │   │   ├── errors.ts
│   │   │   │   ├── redirects.ts
│   │   │   │   └── session.ts
│   │   │   ├── types
│   │   │   │   └── index.ts
│   │   │   └── views
│   │   │       ├── ForgotPasswordView.tsx
│   │   │       ├── LoginView.tsx
│   │   │       ├── RegisterView.tsx
│   │   │       ├── ResetPasswordView.tsx
│   │   │       └── VerifyEmailView.tsx
│   │   ├── billing
│   │   │   ├── api
│   │   │   ├── components
│   │   │   ├── hooks
│   │   │   ├── types
│   │   │   └── views
│   │   ├── dashboard
│   │   │   ├── api
│   │   │   ├── components
│   │   │   ├── hooks
│   │   │   ├── types
│   │   │   └── views
│   │   ├── guest
│   │   │   ├── api
│   │   │   ├── components
│   │   │   ├── hooks
│   │   │   ├── types
│   │   │   └── views
│   │   ├── media
│   │   │   ├── api
│   │   │   ├── components
│   │   │   ├── hooks
│   │   │   ├── types
│   │   │   └── views
│   │   ├── payment
│   │   │   ├── api
│   │   │   ├── components
│   │   │   ├── hooks
│   │   │   ├── types
│   │   │   └── views
│   │   ├── portal
│   │   │   ├── api
│   │   │   ├── components
│   │   │   ├── hooks
│   │   │   ├── types
│   │   │   └── views
│   │   ├── reservation
│   │   │   ├── api
│   │   │   ├── components
│   │   │   ├── hooks
│   │   │   ├── types
│   │   │   └── views
│   │   ├── room
│   │   │   ├── api
│   │   │   ├── components
│   │   │   ├── hooks
│   │   │   ├── types
│   │   │   └── views
│   │   ├── settings
│   │   │   ├── api
│   │   │   ├── components
│   │   │   ├── hooks
│   │   │   ├── types
│   │   │   └── views
│   │   ├── shared
│   │   │   ├── api
│   │   │   │   ├── schema.ts
│   │   │   │   └── server-client.ts
│   │   │   ├── components
│   │   │   │   ├── layout
│   │   │   │   └── ui
│   │   │   │       ├── Button.tsx
│   │   │   │       ├── FormAlert.tsx
│   │   │   │       ├── Logo.tsx
│   │   │   │       └── TextField.tsx
│   │   │   ├── constants
│   │   │   ├── hooks
│   │   │   ├── lib
│   │   │   │   └── site.ts
│   │   │   ├── providers
│   │   │   │   └── QueryProvider.tsx
│   │   │   └── types
│   │   │       └── index.ts
│   │   ├── staff
│   │   │   ├── api
│   │   │   ├── components
│   │   │   ├── hooks
│   │   │   ├── types
│   │   │   └── views
│   │   └── user
│   │       ├── api
│   │       ├── components
│   │       ├── hooks
│   │       ├── types
│   │       └── views
│   └── proxy.ts
├── AGENTS.md
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package.json
├── README.md
├── STRUCTURE-WEB.md
└── tsconfig.json
```

