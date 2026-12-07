import fs from "fs/promises";
import path from "path";
import { siteData } from "./data";
import { ProjectItem, ServiceItem } from "@/types";

export interface ContentStoreData {
  projects: {
    en: ProjectItem[];
    ar: ProjectItem[];
  };
  services: {
    en: ServiceItem[];
    ar: ServiceItem[];
  };
}

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "content.json");

export async function getDynamicContent(): Promise<ContentStoreData> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    
    try {
      const fileData = await fs.readFile(DATA_FILE, "utf-8");
      const parsed: ContentStoreData = JSON.parse(fileData);
      
      // Ensure structure is valid
      if (parsed.projects?.en && parsed.projects?.ar && parsed.services?.en && parsed.services?.ar) {
        return parsed;
      }
    } catch {
      // File doesn't exist or is invalid, will initialize with seed
    }

    // Default Seed from siteData
    const initialData: ContentStoreData = {
      projects: {
        en: siteData.en.portfolioSection.items,
        ar: siteData.ar.portfolioSection.items,
      },
      services: {
        en: siteData.en.servicesSection.items,
        ar: siteData.ar.servicesSection.items,
      },
    };

    await fs.writeFile(DATA_FILE, JSON.stringify(initialData, null, 2), "utf-8");
    return initialData;
  } catch (error) {
    console.error("Error accessing dynamic content store:", error);
    // Fallback to static data
    return {
      projects: {
        en: siteData.en.portfolioSection.items,
        ar: siteData.ar.portfolioSection.items,
      },
      services: {
        en: siteData.en.servicesSection.items,
        ar: siteData.ar.servicesSection.items,
      },
    };
  }
}

export async function saveDynamicContent(data: ContentStoreData): Promise<boolean> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("Error saving dynamic content store:", error);
    return false;
  }
}
