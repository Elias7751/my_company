"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { getDynamicContent, saveDynamicContent, ContentStoreData } from "@/lib/contentStore";
import { ProjectItem, ServiceItem } from "@/types";

const ADMIN_COOKIE_NAME = "aptdev_admin_session";
const DEFAULT_ADMIN_PASS = process.env.ADMIN_PASSWORD || "admin123";

/**
 * Check if the current user has an active admin session
 */
export async function verifyAdminSession(): Promise<boolean> {
  const cookieStore = await cookies();
  const session = cookieStore.get(ADMIN_COOKIE_NAME);
  return session?.value === "authenticated_valid_session";
}

/**
 * Authenticate the admin with password
 */
export async function loginAdmin(password: string): Promise<{ success: boolean; error?: string }> {
  if (password === DEFAULT_ADMIN_PASS) {
    const cookieStore = await cookies();
    cookieStore.set(ADMIN_COOKIE_NAME, "authenticated_valid_session", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });
    return { success: true };
  }
  return { success: false, error: "كلمة المرور غير صحيحة" };
}

/**
 * Logout the admin
 */
export async function logoutAdmin(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
}

/**
 * Fetch dynamic content
 */
export async function fetchContent(): Promise<ContentStoreData> {
  return await getDynamicContent();
}

/**
 * Add or Update Project
 */
export async function upsertProject(payload: {
  id: string;
  en: ProjectItem;
  ar: ProjectItem;
  isNew: boolean;
}): Promise<{ success: boolean; error?: string }> {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return { success: false, error: "غير مصرح لك بإجراء هذه العملية" };
  }

  const data = await getDynamicContent();

  if (payloadFeaturedKeynote(payload)) {
    // If setting as featured, remove featured from others
    data.projects.en.forEach((p) => {
      p.featured = false;
    });
    data.projects.ar.forEach((p) => {
      p.featured = false;
    });
  }

  const enIndex = data.projects.en.findIndex((p) => p.id === payload.id);
  const arIndex = data.projects.ar.findIndex((p) => p.id === payload.id);

  if (payload.isNew || enIndex === -1) {
    // If featured, put at start, otherwise append
    if (payload.en.featured) {
      data.projects.en.unshift(payload.en);
      data.projects.ar.unshift(payload.ar);
    } else {
      data.projects.en.push(payload.en);
      data.projects.ar.push(payload.ar);
    }
  } else {
    // Update existing
    data.projects.en[enIndex] = payload.en;
    if (arIndex !== -1) {
      data.projects.ar[arIndex] = payload.ar;
    } else {
      data.projects.ar.push(payload.ar);
    }

    // If marked featured, move to first position
    if (payload.en.featured) {
      const [itemEn] = data.projects.en.splice(enIndex, 1);
      data.projects.en.unshift(itemEn);

      const newArIndex = data.projects.ar.findIndex((p) => p.id === payload.id);
      if (newArIndex !== -1) {
        const [itemAr] = data.projects.ar.splice(newArIndex, 1);
        data.projects.ar.unshift(itemAr);
      }
    }
  }

  const ok = await saveDynamicContent(data);
  if (ok) {
    revalidatePath("/");
    revalidatePath("/dashboard");
    return { success: true };
  }
  return { success: false, error: "فشل حفظ البيانات" };
}

// Helper for keynote check
function payloadFeaturedKeynote(payload: { en: ProjectItem }): boolean {
  return !!payload.en.featured;
}

/**
 * Remove Project
 */
export async function removeProject(id: string): Promise<{ success: boolean; error?: string }> {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return { success: false, error: "غير مصرح لك بإجراء هذه العملية" };
  }

  const data = await getDynamicContent();
  data.projects.en = data.projects.en.filter((p) => p.id !== id);
  data.projects.ar = data.projects.ar.filter((p) => p.id !== id);

  const ok = await saveDynamicContent(data);
  if (ok) {
    revalidatePath("/");
    revalidatePath("/dashboard");
    return { success: true };
  }
  return { success: false, error: "فشل حذف المشروع" };
}

/**
 * Add or Update Service
 */
export async function upsertService(payload: {
  id: string;
  en: ServiceItem;
  ar: ServiceItem;
  isNew: boolean;
}): Promise<{ success: boolean; error?: string }> {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return { success: false, error: "غير مصرح لك بإجراء هذه العملية" };
  }

  const data = await getDynamicContent();
  const enIndex = data.services.en.findIndex((s) => s.id === payload.id);
  const arIndex = data.services.ar.findIndex((s) => s.id === payload.id);

  if (payload.isNew || enIndex === -1) {
    data.services.en.push(payload.en);
    data.services.ar.push(payload.ar);
  } else {
    data.services.en[enIndex] = payload.en;
    if (arIndex !== -1) {
      data.services.ar[arIndex] = payload.ar;
    } else {
      data.services.ar.push(payload.ar);
    }
  }

  const ok = await saveDynamicContent(data);
  if (ok) {
    revalidatePath("/");
    revalidatePath("/dashboard");
    return { success: true };
  }
  return { success: false, error: "فشل حفظ الخدمة" };
}

/**
 * Remove Service
 */
export async function removeService(id: string): Promise<{ success: boolean; error?: string }> {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return { success: false, error: "غير مصرح لك بإجراء هذه العملية" };
  }

  const data = await getDynamicContent();
  data.services.en = data.services.en.filter((s) => s.id !== id);
  data.services.ar = data.services.ar.filter((s) => s.id !== id);

  const ok = await saveDynamicContent(data);
  if (ok) {
    revalidatePath("/");
    revalidatePath("/dashboard");
    return { success: true };
  }
  return { success: false, error: "فشل حذف الخدمة" };
}
