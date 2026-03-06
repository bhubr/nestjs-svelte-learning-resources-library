// Packt video course ToC scraper
// The goal is *not* to crawl the content itself, only the ToC.
// This will be achieved in two parts:
// 1. Search a list of courses matching a keyword.
//    Example of search URL: https://www.packtpub.com/en-fr/search?q=java%20masterclass&country=fr&language=en&format=Video
//    In this search results page, the result cards are in div.search-page-results-container, which in turn contains a number of div.product-card-v2-content. All the following are children of these divs. The immediate child of each of these is a a.product-card-v2-content-info whose href points to the course. We might also want to get the course title (div.ellipsis-content product-card-v2-content-info-text) and thumbnail url (div.product-card-v2-content-info-image-container > img)
// 2. From the course URL, scrap the static page. The whole ToC is under div#tocBlock.
//    Under div.packt-accordion-title there's a span with e.g. "15 chapters".
//    Then, each level 1 chapter is under a div.packt-accordion-header AND its content is a sibling located just after: a div.packt-accordion-collapse. Under each div.packt-accordion-collapse is a number of level 2 chapters, each being a a.packt-accordion-header whose href is a direct link to that specific section of the course.
import * as cheerio from 'cheerio';
import axios from 'axios';
import {
  access,
  constants,
  mkdir,
  readFile,
  writeFile,
} from 'node:fs/promises';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

interface CourseDescriptor {
  title: string;
  url: string;
  thumbnailUrl: string;
}

interface CourseTOC {
  title: string;
  chapters: Chapter[];
}

interface Chapter {
  title: string;
  url: string;
  subchapters?: Chapter[];
}

async function fetchHTML(url: string): Promise<string> {
  const response = await axios.get(url);
  return response.data;
}

async function fileExistsAsync(filePath: string): Promise<boolean> {
  try {
    await access(filePath, constants.F_OK);
    return true;
  } catch (err) {
    return false;
  }
}

/**
 * Should create `cache` dir under this dir, and save the HTML content of the given URL in a file named with the hash of the URL. If the file already exists, it should return its content instead of fetching it again.
 */
async function fetchCachedHTML(url: string): Promise<string> {
  const cacheDir = join(__dirname, 'cache');
  await mkdir(cacheDir, { recursive: true });

  const hash = createHash('sha256').update(url).digest('hex');
  const cacheFilePath = join(cacheDir, `${hash}.html`);

  if (await fileExistsAsync(cacheFilePath)) {
    return await readFile(cacheFilePath, 'utf-8');
  }

  const html = await fetchHTML(url);
  await writeFile(cacheFilePath, html, 'utf-8');
  return html;
}

/**
 *
 */
async function searchVideoCourses(
  searchTerm: string,
): Promise<CourseDescriptor[]> {
  const searchUrl = `https://www.packtpub.com/en-fr/search?q=${encodeURIComponent(searchTerm)}&country=fr&language=en&format=Video`;
  // Fetch the search results page and parse it to extract course descriptors
  // Implementation for fetching and parsing the search results page goes here

  const response = await fetchCachedHTML(searchUrl);
  const $ = cheerio.load(response);
  const courseDescriptors: CourseDescriptor[] = [];

  $('div.search-page-results-container div.product-card-v2-content').each(
    (_, element) => {
      const title = $(element)
        .find('div.ellipsis-content.product-card-v2-content-info-text')
        .text()
        .trim();
      const url =
        $(element).find('a.product-card-v2-content-info').attr('href') || '';
      const thumbnailUrl =
        $(element)
          .find('div.product-card-v2-content-info-image-container img')
          .attr('src') || '';

      if (title && url) {
        courseDescriptors.push({
          title,
          url: `https://www.packtpub.com${url}`,
          thumbnailUrl,
        });
      }
    },
  );

  return courseDescriptors;
}

/**
 *
 */
// async function crawlVideoCourse(descriptor: CourseDescriptor[]): CourseTOC {}

async function main() {
  const searchTerm = 'java masterclass';
  const courses = await searchVideoCourses(searchTerm);
  console.log(courses);
}

main().catch((err) => {
  console.error('Error:', err);
});
