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
    │   ├── reservation
    │   │   ├── controller
    │   │   │   └── ReservationController.java
    │   │   ├── dto
    │   │   │   ├── request
    │   │   │   │   └── CreateReservationRequest.java
    │   │   │   └── response
    │   │   │       └── ReservationResponse.java
    │   │   ├── enums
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
    │   ├── shared
    │   │   ├── config
    │   │   │   ├── app
    │   │   │   │   └── AppConfig.java
    │   │   │   ├── async
    │   │   │   │   └── AsyncConfig.java
    │   │   │   ├── cache
    │   │   │   │   └── CacheConfig.java
    │   │   │   ├── seed
    │   │   │   │   └── AdminSeeder.java
    │   │   │   └── swagger
    │   │   │       └── SwaggerConfig.java
    │   │   ├── constants
    │   │   │   ├── AsyncConstants.java
    │   │   │   ├── CacheConstants.java
    │   │   │   ├── ClientConstants.java
    │   │   │   └── PageConstants.java
    │   │   ├── dto
    │   │   │   ├── ApiResponse.java
    │   │   │   ├── ClientInfo.java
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

