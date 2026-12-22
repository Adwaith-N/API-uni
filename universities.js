async function searchUniversities() {
  const message = document.getElementById("message");
  const list = document.getElementById("universityList");

  message.textContent = "Loading...";

  try {
    const response = await fetch(
      `http://universities.hipolabs.com/search?country=India`
    );
    const data = await response.json();

    message.textContent = `Total universities found: ${data.length}`;

    data.forEach(uni => {
      list.innerHTML += `
        <tr>
          <td>${uni.name}</td>
          <td>${uni.country}</td>
          <td>${uni["state-province"] || "N/A"}</td>
          <td>${uni.web_pages[0]}</td>
          <td>${uni.domains.join(", ")}</td>
          <td><a href="${uni.web_pages[0]}" target="_blank" class="btn btn-success btn-sm">View Website</a></td>
        </tr>`;
    });
  } catch (error) {
    message.textContent = "Could not fetch data. Check your internet connection.";
  }
}

searchUniversities(); 
