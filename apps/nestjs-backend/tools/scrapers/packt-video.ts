// Packt video course ToC scraper
// The goal is *not* to crawl the content itself, only the ToC.
// This will be achieved in two parts:
// 1. Search a list of courses matching a keyword.
//    Example of search URL: https://www.packtpub.com/en-fr/search?q=java%20masterclass&country=fr&language=en&format=Video
//    In this search results page, the result cards are in div.search-page-results-container, which in turn contains a number of div.product-card-v2-content. All the following are children of these divs. The immediate child of each of these is a a.product-card-v2-content-info whose href points to the course. We might also want to get the course title (div.ellipsis-content product-card-v2-content-info-text) and thumbnail url (div.product-card-v2-content-info-image-container > img)
// 2. From the course URL, scrap the static page. The whole ToC is under div#tocBlock.
//    Under div.packt-accordion-title there's a span with e.g. "15 chapters".
//    Then, each level 1 chapter is under a div.packt-accordion-header AND its content is a sibling located just after: a div.packt-accordion-collapse. Under each div.packt-accordion-collapse is a number of level 2 chapters, each being a a.packt-accordion-header whose href is a direct link to that specific section of the course.
//    Note: we also want the long description of the course, which is in div.product-book-content-details and the duration under the SECOND div.product-meta.product-details-information>device-fc-black-2, with format 5hrs 4mins which we'd convert to minutes e.g. 304.
import * as cheerio from 'cheerio';
import axios from 'axios';
import {
  access,
  constants,
  mkdir,
  readdir,
  readFile,
  writeFile,
} from 'node:fs/promises';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

interface CourseDescriptor {
  title: string;
  url: string;
  thumbnailUrl: string;
  shortDescription: string;
}

interface CourseInfoAndTOC {
  title: string;
  duration: number;
  author: string;
  longTitle: string;
  longDescription: string;
  chapters: Chapter[];
}

interface SubChapter {
  title: string;
  url: string;
}

interface TopLevelChapter {
  title: string;
  subchapters?: SubChapter[];
}

type Chapter = TopLevelChapter | SubChapter;

interface CombinedCourseInfo {
  title: string;
  // the longDescription will go there
  description: string;
  author: string;
  thumbnailUrl: string;
  duration: number;
  chapters: Chapter[];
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

async function writePrettyJSON(filePath: string, data: any): Promise<void> {
  const jsonString = JSON.stringify(data, null, 2);
  await writeFile(filePath, jsonString, 'utf-8');
}

async function readJSON(filePath: string): Promise<any> {
  const content = await readFile(filePath, 'utf-8');
  return JSON.parse(content);
}

/**
 * Should create `cache` dir under this dir, and save the HTML content of the given URL in a file named with the hash of the URL. If the file already exists, it should return its content instead of fetching it again.
 * returns a tuple [fromCache, htmlContent]
 */
async function fetchCachedHTML(url: string): Promise<[boolean, string]> {
  const cacheDir = join(__dirname, 'cache');
  await mkdir(cacheDir, { recursive: true });

  const hash = createHash('sha256').update(url).digest('hex');
  const cacheFilePath = join(cacheDir, `${hash}.html`);

  if (await fileExistsAsync(cacheFilePath)) {
    return [true, await readFile(cacheFilePath, 'utf-8')];
  }

  const html = await fetchHTML(url);
  await writeFile(cacheFilePath, html, 'utf-8');
  return [false, html];
}

function packtDurationToMinutes(duration: string): number {
  const regex = /(?:(\d+)hrs)?\s*(?:(\d+)mins)?/;
  const match = duration.match(regex);

  if (!match) {
    return 0;
  }

  const hours = match[1] ? parseInt(match[1], 10) : 0;
  const minutes = match[2] ? parseInt(match[2], 10) : 0;

  return hours * 60 + minutes;
}

/**
 *
 */
async function searchVideoCourses(
  searchTerm: string,
): Promise<CourseDescriptor[]> {
  const searchUrl = `https://www.packtpub.com/en-fr/search?q=${encodeURIComponent(searchTerm)}&country=fr&language=en&format=Video&sort=publication-newest`;
  // Fetch the search results page and parse it to extract course descriptors
  // Implementation for fetching and parsing the search results page goes here

  const [_, response] = await fetchCachedHTML(searchUrl);
  const $ = cheerio.load(response);

  // get items as regular array so as to remove ESLint warning about cheerio's .each method
  const items = $(
    'div.search-page-results-container div.product-card-v2-content',
  ).toArray();

  // Use a regular map instead of .each to avoid cheerio's weird typing and ESLint warnings

  const courseDescriptors: CourseDescriptor[] = items
    // Both title and description have a bunch of newlines and whitespaces with "Read more" as a suffix, so remove it
    .map((element) => {
      const title = $(element)
        .find('div.ellipsis-content.product-card-v2-content-info-text')
        .text()
        .trim()
        .replace(/[\n ]+Read more/gm, '');
      const url =
        $(element).find('a.product-card-v2-content-info').attr('href') || '';
      const thumbnailUrl =
        $(element)
          .find('div.product-card-v2-content-info-image-container img')
          .attr('src') || '';
      const shortDescription = $(element)
        .find('div.product-card-v2-content-info-description')
        .text()
        .trim()
        .replace(/[\n ]+Read more/gm, '');

      if (title && url) {
        return {
          title,
          // no need to prepend the URL
          url,
          thumbnailUrl,
          shortDescription,
        };
      }
    })
    .filter((descriptor): descriptor is CourseDescriptor => !!descriptor);

  return courseDescriptors;
}

/**
 *
 */
async function crawlVideoCourse(
  descriptor: CourseDescriptor,
): Promise<[boolean, CourseInfoAndTOC]> {
  // Fetch the course page and parse it to extract the ToC
  // Implementation for fetching and parsing the course page goes here

  const [fromCache, response] = await fetchCachedHTML(descriptor.url);
  const $ = cheerio.load(response);

  const longTitle = $('h1.product-title').text().trim();
  const longDescription =
    $('section.product-book-content-details').html()?.trim() ?? '';

  // it is the SECOND div.product-meta.product-details-information>device-fc-black-2 that contains the duration, not the first one, which contains the publication date. So we need to get all div.product-meta.product-details-information and take the second one.
  const durationText = $(
    $('div.product-details-information > span.device-fc-black-2')[1],
  )
    .text()
    .trim();
  const duration = packtDurationToMinutes(durationText);

  const author = $('div.authors > span').toArray().map(el => {
    return $(el).text().trim();
  }).join(', ');

  const chapters: Chapter[] = $('#tocBlock > .packt-accordion > *')
    .toArray()
    .slice(1)
    .reduce((carry: Chapter[], element) => {
      const isHeader = $(element).hasClass('packt-accordion-header');
      if (isHeader) {
        const c = {
          // title is under .packt-accordion-header's first span
          title: $(element).find('span').first().text().trim(),
          subchapters: [],
        };
        return [...carry, c];
      }

      const isCollapse = $(element).hasClass('packt-accordion-collapse');
      if (isCollapse) {
        const subchapters = $(element)
          .find('a.packt-accordion-header')
          .toArray()
          .map((subElement) => ({
            title: $(subElement)
              .find('div.packt-accordion-header-dot')
              .text()
              .trim(),
            url: $(subElement).attr('href') ?? '',
          }));

        if (carry.length > 0) {
          const lastChapter = carry[carry.length - 1];
          if ('subchapters' in lastChapter) {
            lastChapter.subchapters = subchapters;
          }
        }
      }
      return carry;
    }, [] as Chapter[]);

  return [
    fromCache,
    {
      title: descriptor.title,
      longTitle,
      author,
      longDescription,
      duration,
      chapters,
    },
  ];
}

async function crawl(searchTerm: string) {
  const courses = await searchVideoCourses(searchTerm);

  // write under `packt-courses/${searchTerm}/courses.json` the result as JSON
  await mkdir(join(__dirname, `packt-courses/${searchTerm}`), {
    recursive: true,
  });
  await writePrettyJSON(
    join(__dirname, `packt-courses/${searchTerm}/courses.json`),
    courses,
  );

  for (const course of courses) {
    const [fromCache, infoToC] = await crawlVideoCourse(course);
    console.log(`Fetched ToC for course: ${course.title}`);

    await writePrettyJSON(
      `packt-courses/${searchTerm}/${infoToC.title.replace(/[/\\?%*:|"<>]/g, '-')}.json`,
      infoToC,
    );

    // wait 1 second between each crawl to avoid overwhelming the server
    // only if we didn't get the content from cache,
    // otherwise we can proceed immediately to the next crawl
    if (!fromCache) {
      console.log('Waiting 1 second before crawling the next course...');
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
  }
}

//  this will combine the data obtained by crawling a search term into a single
// JSON file containing an array of courses with their info and ToC.
// It will read all the individual course JSON files under
// `packt-courses/${searchTerm}/` and combine them into a single
// `packt-courses/${searchTerm}/combined.json` file.
async function aggregate(searchTerm: string) {
  const dirPath = join(__dirname, `packt-courses/${searchTerm}`);
  // it should throw if the directory doesn't exist
  try {
    await access(dirPath, constants.F_OK);
  } catch (err) {
    throw new Error(
      `Directory ${dirPath} does not exist. Please run the crawl action first.`,
    );
  }

  // FIRST read the courses.json file
  const coursesFilePath = join(dirPath, 'courses.json');
  const parsedCoursesContent = await readFile(coursesFilePath, 'utf-8');
  const courseDescriptors: CourseDescriptor[] =
    JSON.parse(parsedCoursesContent);

  // Find course files
  const files = await readdir(dirPath);
  const courseFiles = files.filter(
    (file) =>
      file.endsWith('.json') &&
      file !== 'courses.json' &&
      file !== 'combined.json',
  );

  const combinedCourseInfos: CombinedCourseInfo[] = [];

  for (const courseDescriptor of courseDescriptors) {
    // Process each course descriptor
    const { title, thumbnailUrl, url } = courseDescriptor;
    console.log(`Processing course: ${title}`);

    // we wanna find the course whose names begins with title
    const courseFile = courseFiles.find((file) => file.startsWith(title));
    if (!courseFile) {
      console.log(`not found: ${title}`);
      continue;
    }

    const courseFilePath = join(dirPath, courseFile);
    const courseInfoAndToC = await readJSON(courseFilePath);

    const combinedCourseInfo: CombinedCourseInfo = {
      title,
      description: courseInfoAndToC.longDescription,
      thumbnailUrl,
      author: courseInfoAndToC.author,
      duration: 0, // TODO: extract duration from the course page
      chapters: courseInfoAndToC.chapters,
    };

    console.log(`Combined course info for ${title}`);

    combinedCourseInfos.push(combinedCourseInfo);
  }

  // write the combined course infos to combined.json
  const combinedFilePath = join(dirPath, 'combined.json');
  await writePrettyJSON(combinedFilePath, combinedCourseInfos);
  console.log(`Combined course info written to ${combinedFilePath}`);
}

async function main() {
  // exit if less than 3 arguments are provided (the first two are node and the script path
  // and the third is the search term)
  if (process.argv.length < 3) {
    throw new Error('Please provide a search term as argument');
  }
  const searchTerm = process.argv[2];

  await crawl(searchTerm);
  await aggregate(searchTerm);
}

main().catch((err) => {
  console.error('Error:', err);
});
