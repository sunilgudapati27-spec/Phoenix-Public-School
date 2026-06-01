/// <reference types="vite/client" />
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult } from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc, serverTimestamp, getDocFromServer } from 'firebase/firestore';
import { UserProfile, UserRole } from './types';
import firebaseAppletConfig from '../firebase-applet-config.json';

// --- SYSTEM ERROR DEFINITIONS FOR SECURITY RULE AUDITING ---
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth?.currentUser?.uid || null,
      email: auth?.currentUser?.email || null,
      emailVerified: auth?.currentUser?.emailVerified || null,
      isAnonymous: auth?.currentUser?.isAnonymous || null,
      tenantId: auth?.currentUser?.tenantId || null
    },
    operationType,
    path
  };
  console.error('Firestore Error Details: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// --- CONFIGURATION STATE ---
const localStorageMockKey = 'pps_erp_use_mock_mode';
const savedMockMode = localStorage.getItem(localStorageMockKey);

// Default to simulated mode because standard cellular SMS requires additional manual console setup.
// To toggle live database connectivity, an educational toggle "Live Live Mode/Demo Mode" will be presented!
export let isUsingMockFirebase = savedMockMode !== null ? savedMockMode === 'true' : true;

export function setUseMockFirebase(value: boolean) {
  isUsingMockFirebase = value;
  localStorage.setItem(localStorageMockKey, String(value));
  window.location.reload(); // Refresh session to apply
}

export let app: any = null;
export let db: any = null;
export let auth: any = null;

try {
  app = getApps().length === 0 ? initializeApp(firebaseAppletConfig) : getApp();
  // Ensure the configured database ID is selected (CRITICAL)
  db = getFirestore(app, firebaseAppletConfig.firestoreDatabaseId);
  auth = getAuth(app);
} catch (err) {
  console.error("Could not load regional Firebase credentials:", err);
}

// --- SEED OR LOAD TESTS CONNECTION ---
async function testConnection() {
  if (db && !isUsingMockFirebase) {
    try {
      await getDocFromServer(doc(db, 'test', 'connection'));
    } catch (error) {
      if (error instanceof Error && error.message.includes('the client is offline')) {
        console.error("Please check your Firebase configuration or network status.");
      }
    }
  }
}
testConnection();

// --- LOCAL STORAGE DATA STORE FOR HIGH-FIDELITY SIMULATION ---
const MOCK_STORAGE_KEY_USERS = 'pps_erp_mock_users';
const MOCK_SESSION_KEY = 'pps_erp_active_session';

const getMockUsers = (): Record<string, UserProfile> => {
  const data = localStorage.getItem(MOCK_STORAGE_KEY_USERS);
  if (!data) {
    const initial: Record<string, UserProfile> = {
      'admin123': {
        uid: 'admin123',
        name: 'Dr. Rajesh Nair',
        role: 'ADMIN',
        phone: '+919999999999',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      'teacher123': {
        uid: 'teacher123',
        name: 'Mrs. Anjali Sharma',
        role: 'TEACHER',
        phone: '+918888888888',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      'parent123': {
        uid: 'parent123',
        name: 'Mr. & Mrs. Verma',
        role: 'PARENT',
        phone: '+917777777777',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    };
    localStorage.setItem(MOCK_STORAGE_KEY_USERS, JSON.stringify(initial));
    return initial;
  }
  return JSON.parse(data);
};

const saveMockUser = (user: UserProfile) => {
  const users = getMockUsers();
  users[user.uid] = user;
  localStorage.setItem(MOCK_STORAGE_KEY_USERS, JSON.stringify(users));
};

export const simulateSendOtp = async (phone: string, role: UserRole): Promise<{ verificationId: string; demoCode: string }> => {
  await new Promise(resolve => setTimeout(resolve, 800));
  
  let demoCode = '123456';
  if (phone.endsWith('9999')) demoCode = '999999';
  if (phone.endsWith('8888')) demoCode = '888888';
  if (phone.endsWith('7777')) demoCode = '777777';

  const verificationId = `sim_${Date.now()}__${phone}__${role}`;
  return { verificationId, demoCode };
};

export const simulateVerifyOtpAndLogin = async (verificationId: string, otp: string): Promise<UserProfile> => {
  await new Promise(resolve => setTimeout(resolve, 600));
  
  const parts = verificationId.split('__');
  const phone = parts[1];
  const role = parts[2] as UserRole;

  let expectedOtp = '123456';
  if (phone.endsWith('9999')) expectedOtp = '999999';
  if (phone.endsWith('8888')) expectedOtp = '888888';
  if (phone.endsWith('7777')) expectedOtp = '777777';

  if (otp !== expectedOtp && otp !== '123456') {
    throw new Error(`Invalid verification code (OTP). Use ${expectedOtp} for this demo number.`);
  }

  const users = getMockUsers();
  let existingUser = Object.values(users).find(u => u.phone === phone && u.role === role);

  if (!existingUser) {
    const uid = `uid_${Math.random().toString(36).substring(2, 11)}`;
    let name = "New External User";
    if (role === 'ADMIN') name = "Admin User (New)";
    if (role === 'TEACHER') name = "Teacher Profile (New)";
    if (role === 'PARENT') name = "Parent Guardian (New)";

    existingUser = {
      uid,
      name,
      role,
      phone,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    saveMockUser(existingUser);
  }

  localStorage.setItem(MOCK_SESSION_KEY, JSON.stringify(existingUser));
  return existingUser;
};

// --- REAL FIREBASE IMPLEMENTATION WRAPPERS WITH SECURITY CONSTRAINTS ---
export const realSendOtp = async (phone: string, containerId: string): Promise<ConfirmationResult> => {
  if (isUsingMockFirebase || !auth) {
    throw new Error("Firebase Auth sdk is inactive. Please turn off Sandbox/Simulation mode using the header checkbox.");
  }

  try {
    const recaptcha = new RecaptchaVerifier(auth, containerId, {
      size: 'invisible',
      callback: () => {}
    });

    return await signInWithPhoneNumber(auth, phone, recaptcha);
  } catch (error) {
    console.error("Firebase sendOtp failure: ", error);
    throw error;
  }
};

export const realVerifyOtp = async (confirmationResult: ConfirmationResult, code: string, role: UserRole): Promise<UserProfile> => {
  if (isUsingMockFirebase || !auth || !db) {
    throw new Error("Firebase SDK is not active or set to Simulation fallback.");
  }

  try {
    const userCredential = await confirmationResult.confirm(code);
    const user = userCredential.user;
    
    // Check if user profile details exist inside Cloud Firestore users path
    const userDocRef = doc(db, "users", user.uid);
    let userDocSnap;
    try {
      userDocSnap = await getDoc(userDocRef);
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `users/${user.uid}`);
      throw error;
    }

    let profile: UserProfile;

    if (userDocSnap && userDocSnap.exists()) {
      const data = userDocSnap.data();
      profile = {
        uid: user.uid,
        name: data.name || 'Anonymous User',
        role: (data.role as UserRole) || role,
        phone: user.phoneNumber || data.phone || '',
        createdAt: data.createdAt?.toDate?.()?.toISOString() || data.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      // Update the user's updatedAt field (merge state tracking) matching rulesets
      try {
        await setDoc(userDocRef, { ...data, updatedAt: serverTimestamp() });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
      }
    } else {
      // Setup dynamic placeholders
      profile = {
        uid: user.uid,
        name: role === 'ADMIN' ? 'Default Administrator' : role === 'TEACHER' ? 'Default Teacher' : 'Default Parent',
        role: role,
        phone: user.phoneNumber || '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      try {
        await setDoc(userDocRef, {
          uid: profile.uid,
          name: profile.name,
          role: profile.role,
          phone: profile.phone,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `users/${user.uid}`);
      }
    }

    localStorage.setItem(MOCK_SESSION_KEY, JSON.stringify(profile));
    return profile;
  } catch (error) {
    console.error("Firebase verifyOtp failure: ", error);
    throw error;
  }
};

// --- SESSION STORAGE INTEGRATION ---
export const getActiveSession = (): UserProfile | null => {
  const data = localStorage.getItem(MOCK_SESSION_KEY);
  if (!data) return null;
  try {
    return JSON.parse(data);
  } catch (e) {
    return null;
  }
};

export const logoutSession = () => {
  localStorage.removeItem(MOCK_SESSION_KEY);
  if (auth && !isUsingMockFirebase) {
    auth.signOut().catch(() => {});
  }
};
