// Step 1: Define async function to fetch and display user data
async function fetchUserData() {
    // Step 2: Define the API endpoint
    const apiUrl = 'https://jsonplaceholder.typicode.com/users';

    // Step 3: Select the data container
    const dataContainer = document.getElementById('api-data');

    try {
        // Step 4: Fetch data from the API
        const response = await fetch(apiUrl);

        // Step 5: Check if the response is ok (status code 200–299)
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        // Step 6: Parse the JSON data
        const users = await response.json();

        // Step 7: Clear the loading message
        dataContainer.innerHTML = '';

        // Step 8: Create a list element
        const userList = document.createElement('ul');

        // Step 9: Loop through users and display names
        users.forEach(user => {
            const listItem = document.createElement('li');
            listItem.textContent = user.name;
            userList.appendChild(listItem);
        });

        // Step 10: Append the list to the container
        dataContainer.appendChild(userList);

    } catch (error) {
        // Step 11: Handle errors
        console.error('Error fetching user data:', error);
        dataContainer.innerHTML = 'Failed to load user data.';
    }
}

// Step 12: Run when DOM content is loaded
document.addEventListener('DOMContentLoaded', fetchUserData);
