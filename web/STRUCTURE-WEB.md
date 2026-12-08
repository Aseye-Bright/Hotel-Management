# Project Structure

```
web/
├── public
│   ├── landing
│   │   └── README.txt
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
├── src
│   ├── app
│   │   ├── (auth)
│   │   │   ├── confirm-email
│   │   │   │   └── page.tsx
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
│   │   ├── (landing)
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── (public)
│   │   │   ├── portal
│   │   │   │   ├── account
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── book
│   │   │   │   │   └── [roomId]
│   │   │   │   ├── profile
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── trips
│   │   │   │   │   └── [id]
│   │   │   │   └── page.tsx
│   │   │   ├── rooms
│   │   │   │   ├── [id]
│   │   │   │   │   └── page.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── layout.tsx
│   │   │   └── loading.tsx
│   │   ├── (staff)
│   │   │   └── dashboard
│   │   │       ├── audit
│   │   │       │   └── page.tsx
│   │   │       ├── billing
│   │   │       │   ├── [id]
│   │   │       │   └── page.tsx
│   │   │       ├── calendar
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
│   │   │       │   ├── [id]
│   │   │       │   └── page.tsx
│   │   │       ├── settings
│   │   │       │   └── page.tsx
│   │   │       ├── staff
│   │   │       │   └── page.tsx
│   │   │       ├── layout.tsx
│   │   │       └── page.tsx
│   │   ├── logout
│   │   │   └── route.ts
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── features
│   │   ├── audit
│   │   │   ├── api
│   │   │   │   └── queries.ts
│   │   │   ├── components
│   │   │   │   ├── AuditDetails.tsx
│   │   │   │   └── AuditFilters.tsx
│   │   │   ├── hooks
│   │   │   ├── lib
│   │   │   │   ├── constants.ts
│   │   │   │   └── filters.ts
│   │   │   ├── types
│   │   │   │   └── index.ts
│   │   │   └── views
│   │   │       └── AuditView.tsx
│   │   ├── auth
│   │   │   ├── api
│   │   │   │   ├── actions.ts
│   │   │   │   ├── confirm.ts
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
│   │   │   │   ├── guard.ts
│   │   │   │   ├── redirects.ts
│   │   │   │   ├── session.ts
│   │   │   │   └── user.ts
│   │   │   ├── types
│   │   │   │   └── index.ts
│   │   │   └── views
│   │   │       ├── ConfirmEmailView.tsx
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
│   │   ├── calendar
│   │   │   ├── api
│   │   │   │   └── queries.ts
│   │   │   ├── components
│   │   │   │   ├── CalendarGrid.tsx
│   │   │   │   └── CalendarGrid.tsx.bak
│   │   │   ├── lib
│   │   │   │   ├── constants.ts
│   │   │   │   └── month.ts
│   │   │   ├── types
│   │   │   │   └── index.ts
│   │   │   └── views
│   │   │       └── CalendarView.tsx
│   │   ├── catalog
│   │   │   ├── api
│   │   │   │   ├── queries.ts
│   │   │   │   └── viewer.ts
│   │   │   ├── components
│   │   │   │   ├── PublicFooter.tsx
│   │   │   │   ├── PublicGallery.tsx
│   │   │   │   ├── PublicNav.tsx
│   │   │   │   ├── PublicRoomCard.tsx
│   │   │   │   ├── RoomsFilterBar.tsx
│   │   │   │   └── StaySearch.tsx
│   │   │   ├── landing
│   │   │   │   ├── content.ts
│   │   │   │   ├── EnquiryForm.tsx
│   │   │   │   ├── ForceLight.tsx
│   │   │   │   ├── images.ts
│   │   │   │   ├── landing.css
│   │   │   │   ├── LandingMotion.tsx
│   │   │   │   └── LandingNav.tsx
│   │   │   ├── lib
│   │   │   │   ├── constants.ts
│   │   │   │   └── filters.ts
│   │   │   ├── types
│   │   │   │   └── index.ts
│   │   │   └── views
│   │   │       ├── HomeView.tsx
│   │   │       ├── RoomPublicView.tsx
│   │   │       └── RoomsBrowseView.tsx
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
│   │   │   │   ├── actions.ts
│   │   │   │   ├── profile-actions.ts
│   │   │   │   ├── profile.ts
│   │   │   │   └── queries.ts
│   │   │   ├── components
│   │   │   │   ├── BookingForm.tsx
│   │   │   │   ├── BookPanel.tsx
│   │   │   │   ├── CancelTrip.tsx
│   │   │   │   ├── PaymentInstructions.tsx
│   │   │   │   ├── PaymentList.tsx
│   │   │   │   ├── PayStatusBadge.tsx
│   │   │   │   ├── ProfileForm.tsx
│   │   │   │   ├── SubmitPaymentForm.tsx
│   │   │   │   ├── TripCard.tsx
│   │   │   │   └── TripStatusBadge.tsx
│   │   │   ├── hooks
│   │   │   ├── lib
│   │   │   │   ├── constants.ts
│   │   │   │   ├── format.ts
│   │   │   │   ├── guard.ts
│   │   │   │   └── profile.ts
│   │   │   ├── types
│   │   │   │   ├── index.ts
│   │   │   │   └── profile.ts
│   │   │   └── views
│   │   │       ├── AccountPageView.tsx
│   │   │       ├── BookView.tsx
│   │   │       ├── ProfileView.tsx
│   │   │       ├── TripDetailView.tsx
│   │   │       └── TripsView.tsx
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
│   │   │   │   ├── detail.ts
│   │   │   │   ├── images.ts
│   │   │   │   └── queries.ts
│   │   │   ├── components
│   │   │   │   ├── DeleteRoomDialog.tsx
│   │   │   │   ├── Pagination.tsx
│   │   │   │   ├── PhotoQueue.tsx
│   │   │   │   ├── RoomCard.tsx
│   │   │   │   ├── RoomEditButton.tsx
│   │   │   │   ├── RoomFilters.tsx
│   │   │   │   ├── RoomFormDialog.tsx
│   │   │   │   ├── RoomGallery.tsx
│   │   │   │   ├── RoomModal.tsx
│   │   │   │   ├── RoomPhotos.tsx
│   │   │   │   ├── RoomsBoard.tsx
│   │   │   │   ├── RoomsError.tsx
│   │   │   │   └── RoomsSkeleton.tsx
│   │   │   ├── hooks
│   │   │   ├── lib
│   │   │   │   ├── add-photo.ts
│   │   │   │   ├── cloudinary.ts
│   │   │   │   ├── constants.ts
│   │   │   │   ├── filters.ts
│   │   │   │   └── images.ts
│   │   │   ├── types
│   │   │   │   └── index.ts
│   │   │   └── views
│   │   │       ├── RoomDetailView.tsx
│   │   │       └── RoomsView.tsx
│   │   ├── settings
│   │   │   ├── api
│   │   │   │   ├── actions.ts
│   │   │   │   └── queries.ts
│   │   │   ├── components
│   │   │   │   ├── SettingsForm.tsx
│   │   │   │   └── SettingsTabs.tsx
│   │   │   ├── hooks
│   │   │   ├── lib
│   │   │   │   └── constants.ts
│   │   │   ├── types
│   │   │   │   └── index.ts
│   │   │   └── views
│   │   │       └── SettingsView.tsx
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
│   │   │   │   │   ├── TopSearch.tsx
│   │   │   │   │   ├── types.ts
│   │   │   │   │   └── UserMenu.tsx
│   │   │   │   └── ui
│   │   │   │       ├── Avatar.tsx
│   │   │   │       ├── Button.tsx
│   │   │   │       ├── Card.tsx
│   │   │   │       ├── Chip.tsx
│   │   │   │       ├── CountUp.tsx
│   │   │   │       ├── Dropdown.tsx
│   │   │   │       ├── FormAlert.tsx
│   │   │   │       ├── ListFilters.tsx
│   │   │   │       ├── ListStates.tsx
│   │   │   │       ├── Logo.tsx
│   │   │   │       ├── Magnetic.tsx
│   │   │   │       ├── Modal.tsx
│   │   │   │       ├── PageLinks.tsx
│   │   │   │       ├── PageSkeleton.tsx
│   │   │   │       ├── RiseTitle.tsx
│   │   │   │       ├── SearchPill.tsx
│   │   │   │       ├── Seg.tsx
│   │   │   │       ├── SelectField.tsx
│   │   │   │       ├── TextField.tsx
│   │   │   │       └── ViewHead.tsx
│   │   │   ├── constants
│   │   │   │   ├── currency.ts
│   │   │   │   ├── nav.ts
│   │   │   │   └── search.ts
│   │   │   ├── hooks
│   │   │   │   ├── useCountUp.ts
│   │   │   │   └── useTheme.ts
│   │   │   ├── lib
│   │   │   │   ├── format.ts
│   │   │   │   ├── money.ts
│   │   │   │   ├── motion.ts
│   │   │   │   ├── scroll-lock.ts
│   │   │   │   ├── search.ts
│   │   │   │   └── site.ts
│   │   │   ├── providers
│   │   │   │   └── QueryProvider.tsx
│   │   │   └── types
│   │   │       └── index.ts
│   │   ├── staff
│   │   │   ├── api
│   │   │   │   ├── actions.ts
│   │   │   │   └── queries.ts
│   │   │   ├── components
│   │   │   │   ├── ChangeRoleDialog.tsx
│   │   │   │   ├── DeactivateStaffDialog.tsx
│   │   │   │   ├── InviteStaffButton.tsx
│   │   │   │   ├── InviteStaffDialog.tsx
│   │   │   │   └── StaffRowActions.tsx
│   │   │   ├── hooks
│   │   │   ├── lib
│   │   │   │   ├── constants.ts
│   │   │   │   └── name.ts
│   │   │   ├── types
│   │   │   │   └── index.ts
│   │   │   └── views
│   │   │       └── StaffView.tsx
│   │   └── user
│   │       ├── api
│   │       │   ├── actions.ts
│   │       │   ├── email-actions.ts
│   │       │   └── queries.ts
│   │       ├── components
│   │       │   ├── DeleteAccountCard.tsx
│   │       │   ├── EmailCard.tsx
│   │       │   ├── PasswordCard.tsx
│   │       │   └── ResendVerification.tsx
│   │       ├── hooks
│   │       ├── lib
│   │       │   └── constants.ts
│   │       ├── types
│   │       │   ├── email.ts
│   │       │   └── index.ts
│   │       └── views
│   │           └── AccountView.tsx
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

