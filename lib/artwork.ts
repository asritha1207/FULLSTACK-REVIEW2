import { API_BASE_URL } from "./api";

export interface Artwork {
  id?: number;
  title: string;
  artistName: string;
  description: string;
  category: string;
  price: number;
  imageUrl: string;
}

export async function getAllArtworks(): Promise<Artwork[]> {
  const response = await fetch(`${API_BASE_URL}/artworks`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch artworks");
  }

  return response.json();
}

export async function getArtworkById(id: string): Promise<Artwork> {
  const response = await fetch(`${API_BASE_URL}/artworks/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch artwork");
  }

  return response.json();
}

export async function createArtwork(artwork: Artwork): Promise<Artwork> {
  const response = await fetch(`${API_BASE_URL}/artworks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(artwork),
  });

  if (!response.ok) {
    throw new Error("Failed to create artwork");
  }

  return response.json();
}

export async function updateArtwork(id: number, artwork: Artwork): Promise<Artwork> {
  const response = await fetch(`${API_BASE_URL}/artworks/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(artwork),
  });

  if (!response.ok) {
    throw new Error("Failed to update artwork");
  }

  return response.json();
}

export async function deleteArtwork(id: number): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/artworks/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete artwork");
  }
}