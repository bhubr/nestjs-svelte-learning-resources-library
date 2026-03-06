// crawl packt-courses dir
// for each course in courses: split on /, the first item gives the subfolder under packt-courses. Then sanitize the 2nd part, replacing : with -. Find in the subfolder the `combined.json` file. Take in this file only courses whose title matches the 2nd part.
// Write full result in a select-packt-courses.json

import fs from 'node:fs';
import path from 'node:path';

const coursesRoot = path.join(__dirname, 'packt-courses');

const courses = [
  'typescript/Advanced TypeScript: Building Production-Grade Applications',
  'typescript/TypeScript for Beginners',
  'typescript/TypeScript for JavaScript Developers',
  'typescript/Understanding TypeScript',
  'typescript/Design Patterns in TypeScript',
  'svelte/Master Svelte 5 & SvelteKit - A Hands-On Guide to Modern Web Development',
  'svelte/Master Svelte Framework - The Complete Course',
  'svelte/Svelte.js - The Complete Guide',
  'nestjs/Mastering NestJS',
  'nestjs/NestJS Developer Lab 2026 - Build a Real API Step-by-Step',
  'java masterclass/Learn Java Unit Testing with JUnit 5 in 20 Steps',
  'java masterclass/Spring Framework Master Class: Java Spring - The Modern Way',
  'java masterclass/Java Multithreading and Parallel Programming Masterclass',
]

  .map((course) => {
    const [subfolder, title] = course.split('/');
    const sanitizedTitle = title.replace(/:/g, '-');
    const combinedPath = path.join(coursesRoot, subfolder, 'combined.json');
    if (!fs.existsSync(combinedPath)) {
      console.warn(`File not found: ${combinedPath}`);
      return null;
    }
    const combinedData = JSON.parse(fs.readFileSync(combinedPath, 'utf-8'));
    const matchedCourse = combinedData.find((c) => c.title === sanitizedTitle);
    if (!matchedCourse) {
      console.warn(`Course not found in combined.json: ${sanitizedTitle}`);
      return null;
    }
    return matchedCourse;
  })
  .filter((course) => course !== null);

fs.writeFileSync(
  path.join(__dirname, 'select-packt-courses.json'),
  JSON.stringify(courses, null, 2),
);
