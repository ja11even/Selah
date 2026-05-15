export async function fetchVerse() {
  try {
    const response = await fetch(
      "https://labs.bible.org/api/?passage=random&type=json"
    );
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching verse:", error);
  }
}
