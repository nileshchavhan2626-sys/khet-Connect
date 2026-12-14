import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "@/lib/prisma";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  secret: process.env.BETTER_AUTH_SECRET!,
  baseURL: process.env.BETTER_AUTH_URL!,
  emailAndPassword: {
    enabled: true,
  },
  phoneNumber: {
    enabled: true,
    // In demo mode, OTP is always DEMO_OTP_CODE
    sendOTP: async ({ phoneNumber, otp }) => {
      const demoOtp = process.env.DEMO_OTP_CODE ?? "123456";
      // In production: call SMS gateway here
      console.log(
        `[DEMO] OTP for ${phoneNumber}: ${demoOtp} (actual: ${otp})`
      );
    },
    verifyOTP: async ({ phoneNumber, otp }) => {
      // Demo mode: accept fixed OTP
      if (process.env.NODE_ENV !== "production") {
        return otp === (process.env.DEMO_OTP_CODE ?? "123456");
      }
      return false; // real SMS gateway handles this in production
    },
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    },
  },
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60, // 5 minutes cache
    },
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "FARMER",
        input: true,
      },
      isVerified: {
        type: "boolean",
        required: false,
        defaultValue: false,
        input: false,
      },
      phone: {
        type: "string",
        required: false,
        input: true,
      },
    },
  },
});

export type Session = typeof auth.$Infer.Session;
