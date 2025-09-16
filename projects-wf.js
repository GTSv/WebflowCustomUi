// THIS CODE IS USED IN WEBFLOW  - DO NOT DELETE!!!
// Test change v.1.0.1

// Axios is imported globally via CDN. The import is done at the index.html
// Create a variable for the API endpoint.
// const API_URL = "http://localhost:4000/";
const API_URL = "https://jnjrmz-3000.csb.app/";
const API_Endpoint = "projects";

let allProjects = [];

async function loadProjects() {
  try {
    const response = await axios.get(`${API_URL}${API_Endpoint}`);
    // console.log("Reading projets w Axios:");
    // console.log(response.data);

    const cardContainer = document.getElementById("grid-container-api");

    response.data.map((project) => {
      const style = document.getElementById("card-tumbnail-api");
      const card = style.cloneNode(true);

      card.removeAttribute("id");
      // card.style.display = 'block';
      // we change the display from hidden to flex
      card.style.display = "flex";

      // we are using querySelector() instead of getElementById().
      // Query selector will scan only within the clonned element (not entire document) and will not create element with the same id
      const img = card.querySelector("#api-sample-img");
      img.src = project.companyLogo;
      img.removeAttribute("id");

      const h3 = card.querySelector("#api-sample-titleShort");
      h3.textContent = project.titleShort;
      h3.removeAttribute("id");

      const t = card.querySelector("#api-sample-keyAreas");
      t.textContent = `${project.keyAreas.substring(0, 240)}`; // Limit to 240 chars
      t.removeAttribute("id");

      cardContainer.appendChild(card);
    });
    console.log("[loadProjects()]: Response:", response);
    return response;
  } catch (error) {
    console.error("Error:", error.response?.status || error.message);
  }
}

// This fires all of the defined functions when the document is "ready" or loaded

allProjects = await loadProjects();
