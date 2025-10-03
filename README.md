# Payment Adapter System

A TypeScript implementation demonstrating the Adapter Design Pattern for integrating multiple payment providers with a unified interface.

## Overview

This project showcases how to integrate different payment systems (Stripe and Razorpay) through adapters, allowing the client code to work with any payment provider without knowing the specific implementation details.

## Architecture

The system consists of:

- **Payment Providers**: Concrete implementations (Stripe, Razorpay)
- **Adapters**: Bridge between the unified interface and provider-specific APIs
- **Validator**: Shared validation logic for payment amounts
- **Client**: Uses the unified interface to process payments

## Key Features

- Unified payment interface across different providers
- Input validation with configurable limits
- Dependency injection for better testability
- Type-safe implementation with TypeScript
- Follows SOLID principles and DRY methodology

## Project Structure

```
adapter_pattern/
├── client.ts                           # Main application entry point
├── interface.ts                        # Payment and validator interfaces
├── payment-providers/
│   ├── adapters/
│   │   ├── stripe-adapter.ts          # Stripe payment adapter
│   │   └── razorpay-adapter.ts        # Razorpay payment adapter
│   ├── stripe.ts                      # Stripe payment implementation
│   ├── razorpay.ts                    # Razorpay payment implementation
│   └── validator.ts                   # Payment validation logic
├── dist/                              # Compiled JavaScript output
├── package.json                       # Project configuration
└── tsconfig.json                      # TypeScript configuration
```

## Usage

1. Install dependencies:
   ```bash
   npm install
   ```

2. Compile TypeScript:
   ```bash
   npm run build
   ```

3. Run the application:
   ```bash
   npm start
   ```

## Example Output

```
Razorpay payment of 100 successful
Stripe payment of 100 successful
```

## Design Patterns

### Adapter Pattern
Each payment provider has its own adapter that implements the common `IPayment` interface, translating method calls to provider-specific APIs.

### Dependency Injection
Validators are injected into adapters, promoting loose coupling and testability.

### Interface Segregation
Separate interfaces for payment processing and validation ensure focused responsibilities.

## Validation Rules

- Payment amounts must be positive numbers
- Maximum payment limit is 1000 units
- Invalid amounts throw descriptive error messages

## Extending the System

To add a new payment provider:

1. Create the provider class with its specific API
2. Implement an adapter that implements `IPayment`
3. Inject the validator dependency
4. Use the adapter through the unified interface

The existing code remains unchanged, demonstrating the Open/Closed Principle.

## Technical Details

- **Language**: TypeScript
- **Module System**: CommonJS
- **Target**: ES2020+
- **Validation**: Custom validator with configurable limits
- **Error Handling**: Descriptive error messages for invalid inputs

This implementation serves as a practical example of how design patterns can create flexible, maintainable systems that can evolve with changing requirements.
