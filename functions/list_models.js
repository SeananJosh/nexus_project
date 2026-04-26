async function listModels() {
  const API_KEY = "AIzaSyBK7hikLCCob8WAuwTVrQsYcUiRy1-gVd0";
  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
        const text = await response.text();
        console.error(`Error ${response.status}: ${text}`);
        return;
    }
    const data = await response.json();
    console.log("Available models:");
    data.models.forEach(m => console.log(` - ${m.name}`));
  } catch (err) {
    console.error("Fetch failed:", err.message);
  }
}

listModels();
