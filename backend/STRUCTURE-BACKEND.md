# Project Structure

```
dev/
└── hotelmanagement
    ├── features
    │   ├── audit
    │   │   ├── controller
    │   │   │   └── AuditController.java
    │   │   ├── dto
    │   │   │   ├── AuditRequest.java
    │   │   │   └── AuditResponse.java
    │   │   ├── enums
    │   │   │   └── AuditAction.java
    │   │   ├── mapper
    │   │   │   └── AuditMapper.java
    │   │   ├── model
    │   │   │   └── AuditLog.java
    │   │   ├── repo
    │   │   │   └── AuditRepo.java
    │   │   └── service
    │   │       └── AuditService.java
    │   ├── auth
    │   │   ├── config
    │   │   │   ├── cors
    │   │   │   │   └── CorsConfig.java
    │   │   │   ├── jwt
    │   │   │   │   ├── JwtFilter.java
    │   │   │   │   └── JwtService.java
    │   │   │   ├── oauth
    │   │   │   │   └── GoogleConfig.java
    │   │   │   ├── passkey
    │   │   │   │   ├── PasskeyConfig.java
    │   │   │   │   ├── PasskeyUserConfig.java
    │   │   │   │   └── WebAuthnConfig.java
    │   │   │   ├── ratelimit
    │   │   │   │   └── RateLimitFilter.java
    │   │   │   ├── security
    │   │   │   │   ├── RestSecurityHandlers.java
    │   │   │   │   └── SecurityConfig.java
    │   │   │   └── userservice
    │   │   │       └── CustomUserDetailsService.java
    │   │   ├── constants
    │   │   │   ├── CorsConstants.java
    │   │   │   ├── HelperConstants.java
    │   │   │   ├── JwtConstants.java
    │   │   │   ├── RateLimitConstants.java
    │   │   │   └── SecurityConstants.java
    │   │   ├── controller
    │   │   │   └── AuthController.java
    │   │   ├── dto
    │   │   │   ├── internal
    │   │   │   │   ├── JwtClaims.java
    │   │   │   │   ├── NameParts.java
    │   │   │   │   └── Verification.java
    │   │   │   ├── request
    │   │   │   │   ├── AccountDeletionRequest.java
    │   │   │   │   ├── AuthRequest.java
    │   │   │   │   ├── EmailChangeRequest.java
    │   │   │   │   ├── ForgotPasswordRequest.java
    │   │   │   │   ├── GoogleRequest.java
    │   │   │   │   ├── PasskeyLoginRequest.java
    │   │   │   │   ├── PasskeyRegistrationRequest.java
    │   │   │   │   ├── PasswordSetupRequest.java
    │   │   │   │   ├── RefreshTokenRequest.java
    │   │   │   │   ├── RegisterRequest.java
    │   │   │   │   └── ResetPasswordRequest.java
    │   │   │   └── response
    │   │   │       ├── AuthResponse.java
    │   │   │       ├── PasskeyOptionsResponse.java
    │   │   │       ├── PasskeyResponse.java
    │   │   │       └── TokenResponse.java
    │   │   ├── mapper
    │   │   │   ├── AuthMapper.java
    │   │   │   └── PasskeyMapper.java
    │   │   ├── model
    │   │   │   ├── Passkey.java
    │   │   │   └── RefreshToken.java
    │   │   ├── repo
    │   │   │   ├── PasskeyRepo.java
    │   │   │   └── RefreshTokenRepo.java
    │   │   └── service
    │   │       ├── helpers
    │   │       │   ├── AuthHelper.java
    │   │       │   └── TokenCleanupJob.java
    │   │       ├── memory
    │   │       │   ├── EVTService.java
    │   │       │   ├── OTPService.java
    │   │       │   ├── POService.java
    │   │       │   └── PRTService.java
    │   │       ├── notification
    │   │       │   └── EmailService.java
    │   │       └── AuthService.java
    │   ├── billing
    │   │   ├── controller
    │   │   │   └── InvoiceController.java
    │   │   ├── dto
    │   │   │   ├── request
    │   │   │   │   └── PayInvoiceRequest.java
    │   │   │   └── response
    │   │   │       └── InvoiceResponse.java
    │   │   ├── enums
    │   │   │   ├── InvoiceStatus.java
    │   │   │   └── PaymentMethod.java
    │   │   ├── filters
    │   │   │   └── InvoiceFilter.java
    │   │   ├── mapper
    │   │   │   └── InvoiceMapper.java
    │   │   ├── model
    │   │   │   └── Invoice.java
    │   │   ├── repo
    │   │   │   └── InvoiceRepo.java
    │   │   ├── service
    │   │   │   └── InvoiceService.java
    │   │   └── specification
    │   │       └── InvoiceSpecification.java
    │   ├── dashboard
    │   │   ├── constants
    │   │   │   └── DashboardConstants.java
    │   │   ├── controller
    │   │   │   └── DashboardController.java
    │   │   ├── dto
    │   │   │   └── response
    │   │   │       ├── AttentionCounts.java
    │   │   │       ├── BookingStats.java
    │   │   │       ├── CalendarDay.java
    │   │   │       ├── CalendarResponse.java
    │   │   │       ├── CsvReport.java
    │   │   │       ├── MoneyStats.java
    │   │   │       ├── OverviewResponse.java
    │   │   │       ├── PeriodMetrics.java
    │   │   │       ├── RoomBoard.java
    │   │   │       ├── RoomTypeStat.java
    │   │   │       ├── SeriesPoint.java
    │   │   │       ├── StayItem.java
    │   │   │       └── TodayResponse.java
    │   │   ├── enums
    │   │   │   └── Granularity.java
    │   │   ├── repo
    │   │   │   └── DashboardRepo.java
    │   │   └── service
    │   │       └── DashboardService.java
    │   ├── guest
    │   │   ├── controller
    │   │   │   └── GuestController.java
    │   │   ├── dto
    │   │   │   ├── request
    │   │   │   │   ├── CreateGuestRequest.java
    │   │   │   │   └── UpdateGuestRequest.java
    │   │   │   └── response
    │   │   │       └── GuestResponse.java
    │   │   ├── enums
    │   │   │   └── GuestIdType.java
    │   │   ├── filters
    │   │   │   └── GuestFilter.java
    │   │   ├── mapper
    │   │   │   └── GuestMapper.java
    │   │   ├── model
    │   │   │   └── Guest.java
    │   │   ├── repo
    │   │   │   └── GuestRepo.java
    │   │   ├── service
    │   │   │   └── GuestService.java
    │   │   └── specification
    │   │       └── GuestSpecification.java
    │   ├── media
    │   │   ├── constants
    │   │   │   └── MediaConstants.java
    │   │   ├── controller
    │   │   │   └── MediaController.java
    │   │   ├── dto
    │   │   │   ├── request
    │   │   │   │   └── ConfirmMediaRequest.java
    │   │   │   └── response
    │   │   │       └── MediaResponse.java
    │   │   ├── enums
    │   │   │   ├── MediaType.java
    │   │   │   └── OwnerType.java
    │   │   ├── model
    │   │   │   └── Media.java
    │   │   ├── repo
    │   │   │   └── MediaRepo.java
    │   │   └── service
    │   │       └── MediaService.java
    │   ├── payment
    │   │   ├── constants
    │   │   │   └── PaymentConstants.java
    │   │   ├── controller
    │   │   │   └── PaymentController.java
    │   │   ├── dto
    │   │   │   ├── request
    │   │   │   │   ├── RefundPaymentRequest.java
    │   │   │   │   ├── RejectPaymentRequest.java
    │   │   │   │   └── SubmitPaymentRequest.java
    │   │   │   └── response
    │   │   │       └── PaymentResponse.java
    │   │   ├── enums
    │   │   │   └── PaymentStatus.java
    │   │   ├── filters
    │   │   │   └── PaymentFilter.java
    │   │   ├── mapper
    │   │   │   └── PaymentMapper.java
    │   │   ├── model
    │   │   │   └── Payment.java
    │   │   ├── repo
    │   │   │   └── PaymentRepo.java
    │   │   ├── service
    │   │   │   └── PaymentService.java
    │   │   └── specification
    │   │       └── PaymentSpecification.java
    │   ├── portal
    │   │   ├── constants
    │   │   │   └── PortalConstants.java
    │   │   ├── controller
    │   │   │   ├── PortalAccountController.java
    │   │   │   ├── PortalPaymentController.java
    │   │   │   ├── PortalReservationController.java
    │   │   │   └── PublicRoomController.java
    │   │   ├── dto
    │   │   │   ├── request
    │   │   │   │   ├── CreateBookingRequest.java
    │   │   │   │   ├── RegisterGuestRequest.java
    │   │   │   │   └── SaveProfileRequest.java
    │   │   │   └── response
    │   │   │       ├── BookingResponse.java
    │   │   │       ├── CancellationResponse.java
    │   │   │       ├── PaymentInstructions.java
    │   │   │       ├── PublicRoomDetailResponse.java
    │   │   │       └── PublicRoomResponse.java
    │   │   ├── filters
    │   │   │   └── PublicRoomFilter.java
    │   │   ├── service
    │   │   │   ├── PortalAccountService.java
    │   │   │   ├── PortalCancellationService.java
    │   │   │   ├── PortalReservationService.java
    │   │   │   └── PublicRoomService.java
    │   │   └── specification
    │   │       └── PublicRoomSpecification.java
    │   ├── reservation
    │   │   ├── controller
    │   │   │   └── ReservationController.java
    │   │   ├── dto
    │   │   │   ├── request
    │   │   │   │   └── CreateReservationRequest.java
    │   │   │   └── response
    │   │   │       └── ReservationResponse.java
    │   │   ├── enums
    │   │   │   ├── ReservationSource.java
    │   │   │   └── ReservationStatus.java
    │   │   ├── filters
    │   │   │   └── ReservationFilter.java
    │   │   ├── mapper
    │   │   │   └── ReservationMapper.java
    │   │   ├── model
    │   │   │   └── Reservation.java
    │   │   ├── repo
    │   │   │   └── ReservationRepo.java
    │   │   ├── service
    │   │   │   ├── ReservationExpiryJob.java
    │   │   │   └── ReservationService.java
    │   │   └── specification
    │   │       └── ReservationSpecification.java
    │   ├── room
    │   │   ├── controller
    │   │   │   └── RoomController.java
    │   │   ├── dto
    │   │   │   ├── request
    │   │   │   │   ├── ChangeRoomStatusRequest.java
    │   │   │   │   ├── CreateRoomRequest.java
    │   │   │   │   └── UpdateRoomRequest.java
    │   │   │   └── response
    │   │   │       └── RoomResponse.java
    │   │   ├── enums
    │   │   │   ├── RoomStatus.java
    │   │   │   └── RoomType.java
    │   │   ├── filters
    │   │   │   └── RoomFilter.java
    │   │   ├── mapper
    │   │   │   └── RoomMapper.java
    │   │   ├── model
    │   │   │   └── Room.java
    │   │   ├── repo
    │   │   │   └── RoomRepo.java
    │   │   ├── service
    │   │   │   └── RoomService.java
    │   │   └── specification
    │   │       └── RoomSpecification.java
    │   ├── settings
    │   │   ├── controller
    │   │   │   └── SettingsController.java
    │   │   ├── dto
    │   │   │   ├── request
    │   │   │   │   └── UpdateSettingsRequest.java
    │   │   │   └── response
    │   │   │       └── SettingsResponse.java
    │   │   ├── enums
    │   │   │   └── MomoNetwork.java
    │   │   ├── mapper
    │   │   │   └── SettingsMapper.java
    │   │   ├── model
    │   │   │   └── HotelSettings.java
    │   │   ├── repo
    │   │   │   └── SettingsRepo.java
    │   │   └── service
    │   │       └── SettingsService.java
    │   ├── shared
    │   │   ├── config
    │   │   │   ├── app
    │   │   │   │   └── AppConfig.java
    │   │   │   ├── async
    │   │   │   │   └── AsyncConfig.java
    │   │   │   ├── cache
    │   │   │   │   └── CacheConfig.java
    │   │   │   ├── cloudinary
    │   │   │   │   └── CloudinaryConfig.java
    │   │   │   ├── seed
    │   │   │   │   └── AdminSeeder.java
    │   │   │   └── swagger
    │   │   │       └── SwaggerConfig.java
    │   │   ├── constants
    │   │   │   ├── AsyncConstants.java
    │   │   │   ├── CacheConstants.java
    │   │   │   ├── ClientConstants.java
    │   │   │   ├── CloudinaryConstants.java
    │   │   │   └── PageConstants.java
    │   │   ├── dto
    │   │   │   ├── ApiResponse.java
    │   │   │   ├── ClientInfo.java
    │   │   │   ├── CloudinaryAsset.java
    │   │   │   ├── CloudinaryRequest.java
    │   │   │   ├── CloudinaryResponse.java
    │   │   │   ├── PageResponse.java
    │   │   │   └── UserPrincipal.java
    │   │   ├── exceptions
    │   │   │   ├── custom
    │   │   │   │   ├── AlreadyExistException.java
    │   │   │   │   ├── AuthenticationException.java
    │   │   │   │   ├── MessageException.java
    │   │   │   │   ├── NotFoundException.java
    │   │   │   │   └── ValidationException.java
    │   │   │   └── AppException.java
    │   │   ├── model
    │   │   │   └── BaseEntity.java
    │   │   └── utils
    │   │       ├── ClientInfoUtils.java
    │   │       ├── CloudinaryUtils.java
    │   │       └── TokenUtils.java
    │   ├── staff
    │   │   ├── controller
    │   │   │   └── StaffController.java
    │   │   ├── dto
    │   │   │   ├── request
    │   │   │   │   ├── ChangeRoleRequest.java
    │   │   │   │   └── CreateStaffRequest.java
    │   │   │   └── response
    │   │   │       └── StaffResponse.java
    │   │   ├── mapper
    │   │   │   └── StaffMapper.java
    │   │   └── service
    │   │       └── StaffService.java
    │   └── user
    │       ├── controller
    │       │   └── UserController.java
    │       ├── dto
    │       │   └── response
    │       │       ├── UserDetailedResponse.java
    │       │       └── UserResponse.java
    │       ├── enums
    │       │   └── Role.java
    │       ├── mapper
    │       │   └── UserMapper.java
    │       ├── model
    │       │   └── User.java
    │       ├── repo
    │       │   └── UserRepo.java
    │       └── service
    │           └── UserService.java
    ├── handler
    │   └── GlobalExceptionHandler.java
    └── HotelManagementApplication.java
```

