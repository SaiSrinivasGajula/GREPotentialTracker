import { leads, type Lead, type InsertLead, users, type User, type InsertUser } from "@shared/schema";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Lead management
  createLead(lead: InsertLead): Promise<Lead>;
  getLeadByEmail(email: string): Promise<Lead | undefined>;
  getAllLeads(): Promise<Lead[]>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private leadsData: Map<number, Lead>;
  currentUserId: number;
  currentLeadId: number;

  constructor() {
    this.users = new Map();
    this.leadsData = new Map();
    this.currentUserId = 1;
    this.currentLeadId = 1;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createLead(insertLead: InsertLead): Promise<Lead> {
    const id = this.currentLeadId++;
    const lead: Lead = { ...insertLead, id };
    this.leadsData.set(id, lead);
    return lead;
  }

  async getLeadByEmail(email: string): Promise<Lead | undefined> {
    return Array.from(this.leadsData.values()).find(
      (lead) => lead.email === email,
    );
  }

  async getAllLeads(): Promise<Lead[]> {
    return Array.from(this.leadsData.values());
  }
}

export const storage = new MemStorage();
