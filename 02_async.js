async function fetchData() {
    try {
        //simulated API data (mock data)
        const response = await Promise.resolve({
            json: async () => ({
                userID: 1,
                id: 1,
                title: "sample post",
                body: "this is a mock data for async/await demonstration"
            })
        });
        const data = await response.json()
        console.log(data);
    }
    catch (error) {
        console.error("error fetchinf data:", error)
    }
}

fetchData();

