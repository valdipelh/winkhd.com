import fs from 'node:fs';
import path from 'node:path';

export interface Movie {
  id: string;
  slug: string;
  ruTitle: string;
  originTitle: string;
  kpId: string;
  kpRating: string;
  imdbId: string;
  imdbRating: string;
  poster: string;
  backdrop: string;
  overview: string;
  year: string;
}

export interface Serial {
  id: string;
  slug: string;
  ruTitle: string;
  originTitle: string;
  kpId: string;
  kpRating: string;
  imdbId: string;
  imdbRating: string;
  poster: string;
  backdrop: string;
  overview: string;
  year: string;
}

function parseCsvLine(line: string): string[] {
  const fields: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      fields.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  fields.push(current.trim());
  return fields;
}

function extractYear(url: string): string {
  const match = url.match(/(\d{4})/);
  return match ? match[1] : '';
}

function extractSlug(url: string): string {
  const match = url.match(/\/(?:movie|series|show)\/([^/]+)/);
  return match ? match[1] : `item-${Date.now()}`;
}

export function loadMovies(): Movie[] {
  const csvPath = path.join(process.cwd(), 'src/data/movies.csv');
  const content = fs.readFileSync(csvPath, 'utf-8');
  const lines = content.split('\n').filter((l) => l.trim());
  const movies: Movie[] = [];

  for (let i = 1; i < lines.length; i++) {
    const fields = parseCsvLine(lines[i]);
    if (fields.length < 12) continue;

    movies.push({
      id: fields[0],
      slug: extractSlug(fields[1]),
      ruTitle: fields[2],
      originTitle: fields[3],
      kpId: fields[4],
      kpRating: fields[5],
      imdbId: fields[6],
      imdbRating: fields[7],
      poster: fields[9],
      backdrop: fields[10],
      overview: fields[11],
      year: extractYear(fields[1]),
    });
  }

  return movies;
}

export function loadSerials(): Serial[] {
  const csvPath = path.join(process.cwd(), 'src/data/serials.csv');
  const content = fs.readFileSync(csvPath, 'utf-8');
  const lines = content.split('\n').filter((l) => l.trim());
  const serials: Serial[] = [];

  for (let i = 1; i < lines.length; i++) {
    const fields = parseCsvLine(lines[i]);
    if (fields.length < 12) continue;

    serials.push({
      id: fields[0],
      slug: extractSlug(fields[1]),
      ruTitle: fields[2],
      originTitle: fields[3],
      kpId: fields[4],
      kpRating: fields[5],
      imdbId: fields[6],
      imdbRating: fields[7],
      poster: fields[9],
      backdrop: fields[10],
      overview: fields[11],
      year: extractYear(fields[1]),
    });
  }

  return serials;
}