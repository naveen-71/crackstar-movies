import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getEntries = async (req: Request, res: Response) => {
  try {
    const entries = await prisma.entry.findMany();
    res.json(entries);
  } catch (error) {
    console.error("Error fetching entries:", error);
    res.status(500).json({ error: "Failed to fetch entries" });
  }
};

export const createEntry = async (req: Request, res: Response) => {
  try {
    const { name, director, year, language, link, type } = req.body;

    if (!name || !director || !year || !language || !link || !type) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const entry = await prisma.entry.create({
      data: { name, director, year, language, link, type },
    });

    res.json(entry);
  } catch (error) {
    console.error("Error creating entry:", error);
    res.status(500).json({ error: "Failed to create entry" });
  }
};

export const updateEntry = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { name, director, year, language, link, type } = req.body;

    const updated = await prisma.entry.update({
      where: { id },
      data: { name, director, year, language, link, type },
    });

    res.json(updated);
  } catch (error) {
    console.error("Error updating entry:", error);
    res.status(500).json({ error: "Failed to update entry" });
  }
};

export const deleteEntry = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    await prisma.entry.delete({ where: { id } });
    res.json({ message: "Entry deleted successfully" });
  } catch (error) {
    console.error("Error deleting entry:", error);
    res.status(500).json({ error: "Failed to delete entry" });
  }
};
