// @ts-nocheck
;(async () => {
    console.log('Script started: Initializing data extraction process.');

    class Translator {
        constructor({ sourceLanguage, targetLanguage }) {
            this.source = sourceLanguage;
            this.target = targetLanguage;
        }

        static async create(config) {
            return new Promise(resolve => {
                setTimeout(() => {
                    resolve(new Translator(config));
                }, 100);
            });
        }

        async translate(text) {
            return new Promise(resolve => {
                setTimeout(() => {
                    resolve(text);
                }, 50);
            });
        }
    }


    // The 'data' array will store the final structured output.
    // [
    //   {
    //     title: [
    //       {
    //         subtitle: [
    //           { 
    //            problem_name: string, points: number, tags: string[], link: string }
    //         ]
    //       }
    //     ]
    //   }
    // ]
    const data = [];

    // Initialize the Translator service. This operation is asynchronous.
    const translator = await Translator.create({
        sourceLanguage: 'it', // Source language as specified in your snippet
        targetLanguage: 'en'  // Target language as specified in your snippet
    });
    console.log('Translator service initialized.');

    const categoryTitleElements = document.querySelectorAll('div.container h3.mb-0.mt-3');
    console.log(`Found ${categoryTitleElements.length} potential category title elements.`);

    for (const titleElement of categoryTitleElements) {
        const rawCategoryTitle = titleElement.innerHTML.trim();
        console.log(`Processing raw category title: "${rawCategoryTitle}"`);

        let categoryTitle = rawCategoryTitle.replace(/\s*\(\d+\/\d+\)\s*$/, '').trim();

        categoryTitle = await translator.translate(categoryTitle);
        console.log(`Cleaned and translated category title: "${categoryTitle}"`);

        const problemsInCurrentCategory = [];

        const problemsContainer = titleElement.parentElement.parentElement.nextElementSibling;
        console.log('Attempting to find problems container for:', categoryTitle, '->', problemsContainer);


        if (problemsContainer && problemsContainer.classList.contains('text-start') &&
            problemsContainer.classList.contains('mt-3') &&
            problemsContainer.classList.contains('row')) {

            console.log('Found valid problems container for category:', categoryTitle);

            const problemItems = problemsContainer.querySelectorAll('a');
            console.log(`Found ${problemItems.length} problem items in category: "${categoryTitle}"`);


            for (const item of problemItems) {
                // --- Extract Problem Name ---
                // Problem name is in an 'h6' element inside the 'a' tag's structure.
                const problemNameElement = item.querySelector('h6');
                const rawProblemName = problemNameElement ? problemNameElement.innerHTML.trim() : 'Unknown Problem (Element not found)';
                console.log(`  Raw problem name found: "${rawProblemName}"`);

                let problemName = await translator.translate(rawProblemName);
                console.log(`  Translated problem name: "${problemName}"`);

                // --- Extract Points ---
                // Points are in a 'span' with classes 'badge bg-danger'.
                const pointsElement = item.querySelector('span.badge.bg-danger');
                let points = 0;
                if (pointsElement) {
                    const pointsTextContent = pointsElement.textContent.trim();
                    points = parseInt(pointsTextContent.replace(/\D/g, '')) || 0;
                    console.log(`  Extracted points: ${points}`);
                } else {
                    console.log('  Points element not found for problem:', problemName);
                }

                // --- Extract Tags ---
                // Tags are in a 'span' with classes 'badge text-dark bg-warning'.
                const tagElements = item.querySelectorAll('span.badge.text-dark.bg-warning');
                const tags = Array.from(tagElements).map(tagEl => tagEl.innerHTML.trim());
                console.log(`  Extracted tags: [${tags.join(', ')}]`);

                // --- Extract HREF Link ---
                // The 'item' itself is the <a> tag, so its href attribute is directly accessible.
                const problemLink = item.href || '';
                console.log(`  Extracted link: ${problemLink}`);


                // Add the extracted problem details to the array for the current category.
                problemsInCurrentCategory.push({
                    problem_name: problemName,
                    points: points,
                    tags: tags,
                    link: problemLink
                });
                console.log('  Problem added to current category:', { problem_name: problemName, points: points, tags: tags, link: problemLink });
            }
            console.log(`Finished processing problems for category: "${categoryTitle}". Total problems: ${problemsInCurrentCategory.length}`);
        } else {
            console.warn(`Skipping problems for category: "${categoryTitle}". Problems container not found or invalid.`);
        }

        // --- Structure the Data for the Current Category ---
        if (problemsInCurrentCategory.length > 0) {
            data.push({
                title: [
                    {
                        name: categoryTitle, // Using 'name' for the category title
                        subtitle: problemsInCurrentCategory
                    }
                ]
            });
            console.log('Category data added to main data array:', { category: categoryTitle, problemsCount: problemsInCurrentCategory.length });
        } else {
            console.log(`No problems found for category "${categoryTitle}", skipping addition to main data array.`);
        }
    }

    console.log('--- Final Extracted Data ---');
    console.log(JSON.stringify(data, null, 2));
    console.log('Script finished.');
})();