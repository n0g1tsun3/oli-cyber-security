// @ts-nocheck
;(async () => {
    console.log('Script started: Using API to fetch data.');

    const BASE_URL = 'https://training.olicyber.it/api';
    const LOGIN_URL = `${BASE_URL}/login`;
    const CHALLENGES_URL = `${BASE_URL}/challenges?noFreeze=false`;

    const USER_EMAIL = process.env.EMAIL;
    const USER_PASSWORD = process.env.PASS;

    if (!USER_EMAIL || !USER_PASSWORD) {
        console.error('ERROR: Please update USER_EMAIL and USER_PASSWORD with your actual credentials.');
        console.log('Script aborted.');
        return;
    }

    let authToken = '';
    let apiResponseData = null;

    try {
        console.log('Attempting to log in to get authentication token...');
        const loginResponse = await fetch(LOGIN_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ email: USER_EMAIL, password: USER_PASSWORD })
        });

        if (!loginResponse.ok) {
            const errorText = await loginResponse.text();
            throw new Error(`Login failed: ${loginResponse.status} ${loginResponse.statusText} - ${errorText}`);
        }

        const loginData = await loginResponse.json();
        authToken = loginData.token;

        if (!authToken) {
            throw new Error('Login successful, but no token was returned in the response.');
        }
        console.log('Login successful. Authentication token obtained.');

        console.log('Fetching challenges data from API...');
        const challengesResponse = await fetch(CHALLENGES_URL, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Authorization': `Bearer ${authToken}`
            }
        });

        if (!challengesResponse.ok) {
            const errorText = await challengesResponse.text();
            throw new Error(`Failed to fetch challenges: ${challengesResponse.status} ${challengesResponse.statusText} - ${errorText}`);
        }

        apiResponseData = await challengesResponse.json().then(t => t.events);
        console.log(`Successfully fetched API response data.`);

    } catch (error) {
        console.error('API request or processing error:', error.message);
        console.log('Data extraction failed. Please check the error message above and your credentials.');
        return;
    }

    console.log('--- Final Extracted Data from API (Formatted) ---');
    console.log(JSON.stringify(apiResponseData, null, 2));
    Bun.write('data.ts', `export default ${JSON.stringify(apiResponseData, null, 2)}`)
    console.log('Script finished.');
})();
