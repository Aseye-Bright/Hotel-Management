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
│   │   ├── (staff)
│   │   │   └── dashboard
│   │   │       ├── billing
│   │   │       │   ├── [id]
│   │   │       │   └── page.tsx
│   │   │       ├── export
│   │   │       │   └── route.ts
│   │   │       ├── guests
│   │   │       │   └── page.tsx
│   │   │       ├── payments
│   │   │       │   ├── [id]
│   │   │       │   └── page.tsx
│   │   │       ├── reservations
│   │   │       │   ├── [id]
│   │   │       │   └── page.tsx
│   │   │       ├── rooms
│   │   │       │   └── page.tsx
│   │   │       ├── layout.tsx
│   │   │       └── page.tsx
│   │   ├── logout
│   │   │   └── route.ts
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
│   │   │   │   ├── session.ts
│   │   │   │   └── user.ts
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
│   │   │   │   ├── actions.ts
│   │   │   │   └── queries.ts
│   │   │   ├── components
│   │   │   │   ├── InvoiceStatusBadge.tsx
│   │   │   │   ├── PayInvoice.tsx
│   │   │   │   └── ReservationMoney.tsx
│   │   │   ├── hooks
│   │   │   ├── lib
│   │   │   │   ├── constants.ts
│   │   │   │   └── filters.ts
│   │   │   ├── types
│   │   │   │   └── index.ts
│   │   │   └── views
│   │   │       ├── InvoiceDetailView.tsx
│   │   │       └── InvoicesView.tsx
│   │   ├── dashboard
│   │   │   ├── api
│   │   │   │   └── queries.ts
│   │   │   ├── components
│   │   │   │   ├── AttentionCard.tsx
│   │   │   │   ├── DashboardError.tsx
│   │   │   │   ├── DashboardSkeleton.tsx
│   │   │   │   ├── MoneyCard.tsx
│   │   │   │   ├── RangeControls.tsx
│   │   │   │   ├── RevenueChart.tsx
│   │   │   │   ├── RoomGauge.tsx
│   │   │   │   ├── RoomTypeCard.tsx
│   │   │   │   ├── StatCard.tsx
│   │   │   │   └── StayList.tsx
│   │   │   ├── hooks
│   │   │   ├── lib
│   │   │   │   ├── overview.ts
│   │   │   │   └── range.ts
│   │   │   ├── types
│   │   │   │   └── index.ts
│   │   │   └── views
│   │   │       ├── AdminDashboardView.tsx
│   │   │       ├── DashboardView.tsx
│   │   │       └── FrontDeskView.tsx
│   │   ├── guest
│   │   │   ├── api
│   │   │   │   ├── actions.ts
│   │   │   │   └── queries.ts
│   │   │   ├── components
│   │   │   │   ├── DeleteGuestDialog.tsx
│   │   │   │   ├── GuestFilters.tsx
│   │   │   │   ├── GuestFormDialog.tsx
│   │   │   │   ├── GuestRow.tsx
│   │   │   │   ├── GuestsBoard.tsx
│   │   │   │   ├── GuestsError.tsx
│   │   │   │   ├── GuestsSkeleton.tsx
│   │   │   │   └── Pagination.tsx
│   │   │   ├── hooks
│   │   │   ├── lib
│   │   │   │   ├── constants.ts
│   │   │   │   └── filters.ts
│   │   │   ├── types
│   │   │   │   └── index.ts
│   │   │   └── views
│   │   │       └── GuestsView.tsx
│   │   ├── media
│   │   │   ├── api
│   │   │   ├── components
│   │   │   ├── hooks
│   │   │   ├── types
│   │   │   └── views
│   │   ├── payment
│   │   │   ├── api
│   │   │   │   ├── actions.ts
│   │   │   │   └── queries.ts
│   │   │   ├── components
│   │   │   │   ├── PaymentActions.tsx
│   │   │   │   └── PaymentStatusBadge.tsx
│   │   │   ├── hooks
│   │   │   ├── lib
│   │   │   │   ├── constants.ts
│   │   │   │   └── filters.ts
│   │   │   ├── types
│   │   │   │   └── index.ts
│   │   │   └── views
│   │   │       ├── PaymentDetailView.tsx
│   │   │       └── PaymentsView.tsx
│   │   ├── portal
│   │   │   ├── api
│   │   │   ├── components
│   │   │   ├── hooks
│   │   │   ├── types
│   │   │   └── views
│   │   ├── reservation
│   │   │   ├── api
│   │   │   │   ├── actions.ts
│   │   │   │   ├── lookups.ts
│   │   │   │   └── queries.ts
│   │   │   ├── components
│   │   │   │   ├── CancelDialog.tsx
│   │   │   │   ├── NewReservationDialog.tsx
│   │   │   │   ├── Pagination.tsx
│   │   │   │   ├── ReservationActions.tsx
│   │   │   │   ├── ReservationFilters.tsx
│   │   │   │   ├── ReservationRow.tsx
│   │   │   │   ├── ReservationsBoard.tsx
│   │   │   │   ├── ReservationsError.tsx
│   │   │   │   ├── ReservationsSkeleton.tsx
│   │   │   │   └── StatusBadge.tsx
│   │   │   ├── hooks
│   │   │   ├── lib
│   │   │   │   ├── constants.ts
│   │   │   │   ├── dates.ts
│   │   │   │   └── filters.ts
│   │   │   ├── types
│   │   │   │   └── index.ts
│   │   │   └── views
│   │   │       ├── ReservationDetailView.tsx
│   │   │       └── ReservationsView.tsx
│   │   ├── room
│   │   │   ├── api
│   │   │   │   ├── actions.ts
│   │   │   │   └── queries.ts
│   │   │   ├── components
│   │   │   │   ├── DeleteRoomDialog.tsx
│   │   │   │   ├── Pagination.tsx
│   │   │   │   ├── RoomCard.tsx
│   │   │   │   ├── RoomFilters.tsx
│   │   │   │   ├── RoomFormDialog.tsx
│   │   │   │   ├── RoomModal.tsx
│   │   │   │   ├── RoomsBoard.tsx
│   │   │   │   ├── RoomsError.tsx
│   │   │   │   └── RoomsSkeleton.tsx
│   │   │   ├── hooks
│   │   │   ├── lib
│   │   │   │   ├── constants.ts
│   │   │   │   └── filters.ts
│   │   │   ├── types
│   │   │   │   └── index.ts
│   │   │   └── views
│   │   │       └── RoomsView.tsx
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
│   │   │   │   │   ├── AppShell.tsx
│   │   │   │   │   ├── PageTransition.tsx
│   │   │   │   │   ├── Sidebar.tsx
│   │   │   │   │   ├── StaffGate.tsx
│   │   │   │   │   ├── TabBar.tsx
│   │   │   │   │   ├── ThemeToggle.tsx
│   │   │   │   │   ├── Topbar.tsx
│   │   │   │   │   ├── types.ts
│   │   │   │   │   └── UserMenu.tsx
│   │   │   │   └── ui
│   │   │   │       ├── Avatar.tsx
│   │   │   │       ├── Button.tsx
│   │   │   │       ├── Card.tsx
│   │   │   │       ├── Chip.tsx
│   │   │   │       ├── CountUp.tsx
│   │   │   │       ├── FormAlert.tsx
│   │   │   │       ├── ListFilters.tsx
│   │   │   │       ├── ListStates.tsx
│   │   │   │       ├── Logo.tsx
│   │   │   │       ├── Magnetic.tsx
│   │   │   │       ├── Modal.tsx
│   │   │   │       ├── PageLinks.tsx
│   │   │   │       ├── RiseTitle.tsx
│   │   │   │       ├── Seg.tsx
│   │   │   │       ├── TextField.tsx
│   │   │   │       └── ViewHead.tsx
│   │   │   ├── constants
│   │   │   │   ├── currency.ts
│   │   │   │   └── nav.ts
│   │   │   ├── hooks
│   │   │   │   ├── useCountUp.ts
│   │   │   │   └── useTheme.ts
│   │   │   ├── lib
│   │   │   │   ├── format.ts
│   │   │   │   ├── money.ts
│   │   │   │   ├── motion.ts
│   │   │   │   ├── search.ts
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
├── tsconfig.json
└── tsconfig.tsbuildinfo
```

